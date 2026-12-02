package com.example.investments.integration.google;
import org.springframework.stereotype.Service;
/** OAuth callback is provided by Spring Security. Implement token vault + sync worker before production use. */
@Service public class GoogleIntegrationService {
 public String[] supportedScopes(){return new String[]{
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/spreadsheets"};}
 public String calendarSyncDesign(){return "Use incremental sync tokens; if Google returns 410, discard token and full-sync. Use ETags and an outbox for writes.";}
 public String sheetsSyncDesign(){return "Require explicit spreadsheet ID, tab and range; batch read/write only that range.";}
}
