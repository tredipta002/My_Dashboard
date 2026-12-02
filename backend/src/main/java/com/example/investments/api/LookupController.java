package com.example.investments.api;

import com.example.investments.integration.lookup.LookupService;
import com.example.investments.integration.lookup.LookupService.Suggestion;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/lookup")
@CrossOrigin(origins = "http://localhost:5173")
public class LookupController {
  private final LookupService lookup;
  public LookupController(LookupService lookup) { this.lookup = lookup; }

  /** Type-ahead: GET /api/lookup/search?q=relia&type=ALL|EQUITY|MUTUAL_FUND */
  @GetMapping("/search")
  public List<Suggestion> search(@RequestParam String q, @RequestParam(defaultValue = "ALL") String type) {
    return lookup.search(q, type);
  }

  /** Full autofill payload (price + sector) once the user picks a suggestion. */
  @GetMapping("/details")
  public ResponseEntity<Suggestion> details(@RequestParam String type, @RequestParam String symbol) {
    return lookup.details(type, symbol).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
  }
}
