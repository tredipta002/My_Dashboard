package com.example.investments.api;

import com.example.investments.domain.*;
import com.example.investments.repo.*;
import org.springframework.web.bind.annotation.*;
import java.math.*;
import java.util.*;
import java.util.stream.*;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins="http://localhost:5173")
public class PortfolioController {
  private final InstrumentRepository instruments;
  private final TransactionRepository transactions;
  public PortfolioController(InstrumentRepository instruments, TransactionRepository transactions) {
    this.instruments=instruments; this.transactions=transactions;
  }

  @GetMapping("/summary")
  public PortfolioSummary summary() {
    List<Instrument> all=instruments.findByOwnerIdOrderByName("local-user");
    List<InvestmentTransaction> txs=transactions.findByOwnerIdOrderByTradeDateDesc("local-user");
    Map<UUID,List<InvestmentTransaction>> byInstrument=txs.stream()
      .filter(t -> t.getInstrument()!=null)
      .collect(Collectors.groupingBy(t -> t.getInstrument().getId()));
    List<Holding> holdings=new ArrayList<>();
    BigDecimal totalCost=BigDecimal.ZERO, totalValue=BigDecimal.ZERO, realized=BigDecimal.ZERO;
    for(Instrument instrument:all) {
      List<InvestmentTransaction> ledger=byInstrument.getOrDefault(instrument.getId(),List.of()).stream()
        .sorted(Comparator.comparing(InvestmentTransaction::getTradeDate)).toList();
      BigDecimal quantity=BigDecimal.ZERO, cost=BigDecimal.ZERO, realizedForInstrument=BigDecimal.ZERO;
      for(InvestmentTransaction tx:ledger) {
        BigDecimal q=tx.getQuantity()==null?BigDecimal.ZERO:tx.getQuantity();
        BigDecimal px=tx.getUnitPrice()==null?BigDecimal.ZERO:tx.getUnitPrice();
        BigDecimal charges=(tx.getFees()==null?BigDecimal.ZERO:tx.getFees()).add(tx.getTaxes()==null?BigDecimal.ZERO:tx.getTaxes());
        if(tx.getTransactionType()==TransactionType.BUY) {
          quantity=quantity.add(q); cost=cost.add(q.multiply(px).add(charges));
        } else if(tx.getTransactionType()==TransactionType.SELL) {
          BigDecimal avg=quantity.signum()==0?BigDecimal.ZERO:cost.divide(quantity,10,RoundingMode.HALF_UP);
          BigDecimal sold=q.min(quantity.max(BigDecimal.ZERO));
          realizedForInstrument=realizedForInstrument.add(sold.multiply(px).subtract(sold.multiply(avg)).subtract(charges));
          cost=cost.subtract(sold.multiply(avg)); quantity=quantity.subtract(sold);
        }
      }
      BigDecimal avg=quantity.signum()==0?BigDecimal.ZERO:cost.divide(quantity,8,RoundingMode.HALF_UP);
      BigDecimal price=instrument.getLatestPrice()==null?BigDecimal.ZERO:instrument.getLatestPrice();
      BigDecimal value=quantity.multiply(price);
      BigDecimal unrealized=value.subtract(cost);
      holdings.add(new Holding(instrument.getId(),instrument.getSymbol(),instrument.getName(),
        instrument.getAssetClass().name(),quantity,avg,cost,price,value,unrealized,realizedForInstrument));
      totalCost=totalCost.add(cost); totalValue=totalValue.add(value); realized=realized.add(realizedForInstrument);
    }
    return new PortfolioSummary(totalCost,totalValue,totalValue.subtract(totalCost),realized,
      totalValue.subtract(totalCost).add(realized),holdings);
  }

  public record Holding(UUID instrumentId,String symbol,String name,String assetClass,
    BigDecimal quantity,BigDecimal averageCost,BigDecimal investedValue,BigDecimal latestPrice,
    BigDecimal marketValue,BigDecimal unrealizedPnl,BigDecimal realizedPnl) {}
  public record PortfolioSummary(BigDecimal investedValue,BigDecimal marketValue,
    BigDecimal unrealizedPnl,BigDecimal realizedPnl,BigDecimal totalPnl,List<Holding> holdings) {}
}
