package com.example.investments.integration.lookup;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.net.URI;
import java.net.http.*;
import java.time.*;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Supplier;
import java.util.regex.*;
import java.util.stream.Collectors;

/**
 * Looks up company / mutual-fund metadata so the UI can autofill the form.
 *  - Mutual funds : AMFI NAVAll.txt  (scheme code, ISIN, name, NAV, category)
 *  - Equities     : NSE EQUITY_L.csv (symbol, name, ISIN)
 *  - Enrichment   : Yahoo chart endpoint (price) + Screener (sector/industry), fetched per symbol on demand
 * All sources are public but unofficial/scraped: every call degrades gracefully to "no data".
 */
@Service
public class LookupService {
  private static final Logger log = LoggerFactory.getLogger(LookupService.class);
  private static final String UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";
  private static final HttpClient HTTP = HttpClient.newBuilder()
      .followRedirects(HttpClient.Redirect.NORMAL).connectTimeout(Duration.ofSeconds(10)).build();
  private final ObjectMapper mapper = new ObjectMapper();

  public record Suggestion(String symbol, String name, String assetClass, String exchange, String isin,
                           BigDecimal price, String priceDate, String category,
                           String broadSector, String sector, String broadIndustry, String industry) {
    Suggestion withPrice(BigDecimal p, String d) {
      return new Suggestion(symbol, name, assetClass, exchange, isin, p, d, category, broadSector, sector, broadIndustry, industry);
    }
    Suggestion withSector(String bs, String s, String bi, String i) {
      return new Suggestion(symbol, name, assetClass, exchange, isin, price, priceDate, category, bs, s, bi, i);
    }
  }

  private static final class Cached {
    volatile List<Suggestion> data = List.of();
    volatile Instant ok = Instant.EPOCH, tried = Instant.EPOCH;
  }
  private final Cached funds = new Cached(), equities = new Cached();
  private record CachedDetail(Suggestion s, Instant at) {}
  private final Map<String, CachedDetail> detailCache = new ConcurrentHashMap<>();

  /* ------------------------------ public API ------------------------------ */

  public List<Suggestion> search(String q, String type) {
    String query = q == null ? "" : q.trim().toLowerCase();
    if (query.length() < 2) return List.of();
    List<Suggestion> out = new ArrayList<>();
    if (!"MUTUAL_FUND".equalsIgnoreCase(type)) out.addAll(rank(equitiesList(), query, 6));
    if (!"EQUITY".equalsIgnoreCase(type) && query.length() >= 3) out.addAll(rank(fundsList(), query, 10 - out.size()));
    return out;
  }

  public Optional<Suggestion> details(String type, String symbol) {
    if (symbol == null || symbol.isBlank()) return Optional.empty();
    String sym = symbol.trim().toUpperCase();
    if ("MUTUAL_FUND".equalsIgnoreCase(type)) {
      return fundsList().stream().filter(f -> f.symbol().equals(sym)).findFirst();
    }
    String key = "EQ:" + sym;
    CachedDetail cd = detailCache.get(key);
    if (cd != null && cd.at().isAfter(Instant.now().minusSeconds(300))) return Optional.of(cd.s());

    Suggestion base = equitiesList().stream().filter(e -> e.symbol().equals(sym)).findFirst()
        .orElse(new Suggestion(sym, sym, "EQUITY", "NSE", null, null, null, null, null, null, null, null));
    base = enrichPrice(base);
    base = enrichSector(base);
    detailCache.put(key, new CachedDetail(base, Instant.now()));
    return Optional.of(base);
  }

  /* ------------------------------ search ranking ------------------------------ */

  private List<Suggestion> rank(List<Suggestion> src, String query, int limit) {
    if (limit <= 0) return List.of();
    String[] tokens = query.split("\\s+");
    return src.stream()
        .filter(s -> {
          String hay = (s.symbol() + " " + s.name() + " " + (s.isin() == null ? "" : s.isin())).toLowerCase();
          for (String t : tokens) if (!hay.contains(t)) return false;
          return true;
        })
        .sorted(Comparator.comparingInt((Suggestion s) -> score(s, query)).thenComparing(Suggestion::name))
        .limit(limit).collect(Collectors.toList());
  }
  private int score(Suggestion s, String q) {
    String sym = s.symbol().toLowerCase(), name = s.name().toLowerCase();
    if (sym.equals(q)) return 0;
    if (sym.startsWith(q)) return 1;
    if (name.startsWith(q)) return 2;
    return 3;
  }

  /* ------------------------------ cached lists ------------------------------ */

  private List<Suggestion> fundsList()    { return get(funds, Duration.ofHours(6), this::loadFunds); }
  private List<Suggestion> equitiesList() { return get(equities, Duration.ofHours(24), this::loadEquities); }

  private List<Suggestion> get(Cached c, Duration ttl, Supplier<Optional<List<Suggestion>>> loader) {
    synchronized (c) {
      Instant now = Instant.now();
      boolean stale = now.isAfter(c.ok.plus(ttl));
      boolean cooled = now.isAfter(c.tried.plusSeconds(120)); // don't hammer a failing source
      if (stale && cooled) {
        c.tried = now;
        loader.get().ifPresent(l -> { c.data = l; c.ok = Instant.now(); });
      }
      return c.data;
    }
  }

  /** AMFI format: category/fund-house lines (no ';') followed by "code;isin1;isin2;name;nav;date" rows. */
  private Optional<List<Suggestion>> loadFunds() {
    return fetch("https://www.amfiindia.com/spages/NAVAll.txt", Map.of(), 3).map(body -> {
      List<Suggestion> out = new ArrayList<>(15000);
      Pattern paren = Pattern.compile("\\((.*)\\)");
      String category = "", house = "";
      for (String raw : body.split("\\r?\\n")) {
        String line = raw.trim();
        if (line.isEmpty() || line.startsWith("Scheme Code")) continue;
        if (line.contains(";")) {
          String[] p = line.split(";", -1);
          if (p.length < 6) continue;
          BigDecimal nav;
          try { nav = new BigDecimal(p[4].trim()); } catch (Exception e) { continue; } // "N.A."
          String isin = (p[1].isBlank() || p[1].trim().equals("-")) ? p[2].trim() : p[1].trim();
          out.add(new Suggestion(p[0].trim(), p[3].trim(), "MUTUAL_FUND", null, isin.isBlank() ? null : isin,
              nav, p[5].trim(), (category.isBlank() ? "" : category + " · ") + house, null, null, null, null));
        } else if (line.startsWith("Open Ended") || line.startsWith("Close Ended") || line.startsWith("Interval Fund")) {
          Matcher m = paren.matcher(line);
          category = m.find() ? m.group(1) : line;
        } else {
          house = line;
        }
      }
      log.info("Loaded {} AMFI schemes", out.size());
      return out;
    });
  }

  /** NSE listed equities. NSE rejects requests without browser-like headers. */
  private Optional<List<Suggestion>> loadEquities() {
    Map<String, String> h = Map.of("Accept", "text/csv,*/*", "Referer", "https://www.nseindia.com/");
    return fetch("https://nsearchives.nseindia.com/content/equities/EQUITY_L.csv", h, 3).map(body -> {
      List<Suggestion> out = new ArrayList<>(3000);
      String[] lines = body.split("\\r?\\n");
      for (int i = 1; i < lines.length; i++) {
        String[] c = lines[i].split(",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)", -1); // CSV split, quote-aware
        if (c.length < 7) continue;
        out.add(new Suggestion(c[0].trim(), c[1].replace("\"", "").trim(), "EQUITY", "NSE", c[6].trim(),
            null, null, null, null, null, null, null));
      }
      log.info("Loaded {} NSE equities", out.size());
      return out;
    });
  }

  /* ------------------------------ per-symbol enrichment ------------------------------ */

  private Suggestion enrichPrice(Suggestion s) {
    try {
      String url = "https://query1.finance.yahoo.com/v8/finance/chart/" + s.symbol() + ".NS?range=1d&interval=1d";
      Optional<String> body = fetch(url, Map.of("Accept", "application/json"), 2);
      if (body.isEmpty()) return s;
      JsonNode meta = mapper.readTree(body.get()).path("chart").path("result").path(0).path("meta");
      JsonNode px = meta.path("regularMarketPrice");
      if (px.isNumber()) {
        String date = meta.path("regularMarketTime").isNumber()
            ? Instant.ofEpochSecond(meta.path("regularMarketTime").asLong()).atZone(ZoneId.of("Asia/Kolkata")).toLocalDate().toString()
            : null;
        return s.withPrice(BigDecimal.valueOf(px.asDouble()), date);
      }
    } catch (Exception e) { log.warn("Price lookup failed for {}: {}", s.symbol(), e.getMessage()); }
    return s;
  }

  /** Java port of fetchCompanyData() from the Apps Script: first four /market/ links = sector hierarchy. */
  private Suggestion enrichSector(Suggestion s) {
    try {
      for (String path : new String[]{"/consolidated/", "/"}) {   // some companies only have standalone pages
        Optional<String> html = fetch("https://www.screener.in/company/" + s.symbol() + path, Map.of(), 2);
        if (html.isEmpty()) continue;
        Matcher m = Pattern.compile("<a href=\"/market/[^\"]+\"[^>]*>(.*?)</a>", Pattern.DOTALL).matcher(html.get());
        List<String> links = new ArrayList<>();
        while (m.find()) links.add(m.group(1).replaceAll("<[^>]*>", "").replace("&amp;", "&").trim());
        if (links.size() >= 4) return s.withSector(links.get(0), links.get(1), links.get(2), links.get(3));
      }
    } catch (Exception e) { log.warn("Sector lookup failed for {}: {}", s.symbol(), e.getMessage()); }
    return s;
  }

  /* ------------------------------ HTTP with retry ------------------------------ */

  private Optional<String> fetch(String url, Map<String, String> headers, int retries) {
    for (int attempt = 1; attempt <= retries; attempt++) {
      try {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create(url)).timeout(Duration.ofSeconds(20))
            .header("User-Agent", UA).header("Accept", "text/html,application/json,text/plain");
        headers.forEach(b::header);
        HttpResponse<String> r = HTTP.send(b.build(), HttpResponse.BodyHandlers.ofString());
        if (r.statusCode() / 100 == 2) return Optional.of(r.body());
        log.warn("Attempt {} failed for {} | HTTP {}", attempt, url, r.statusCode());
      } catch (InterruptedException e) {
        Thread.currentThread().interrupt(); return Optional.empty();
      } catch (Exception e) {
        log.warn("Attempt {} error for {}: {}", attempt, url, e.getMessage());
      }
      try { Thread.sleep(attempt * 800L); } catch (InterruptedException e) { Thread.currentThread().interrupt(); return Optional.empty(); }
    }
    return Optional.empty();
  }
}
