package com.example.investments.api;
import com.example.investments.integration.google.GoogleIntegrationService;
import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/integrations")
public class IntegrationController {
 private final GoogleIntegrationService google;
 public IntegrationController(GoogleIntegrationService g){google=g;}
 @GetMapping("/google/capabilities") public Map<String,Object> googleCapabilities(){
  return Map.of("calendar",true,"sheets",true,"scopes",google.supportedScopes(),
   "calendarSync",google.calendarSyncDesign(),"sheetsSync",google.sheetsSyncDesign(),
   "status","OAUTH_AND_SYNC_WORKER_REQUIRE_CONFIGURATION");
 }
 @GetMapping("/brokers") public List<String> brokers(){return List.of("zerodha","groww","angel-one","manual");}
}
