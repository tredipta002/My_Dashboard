# Architecture

```text
React / TypeScript (Vite, responsive web)
          |
          | HTTPS JSON API
          v
Spring Boot REST API
  |        |             |
  |        |             +-- Google Calendar / Sheets adapters
  |        +---------------- BrokerAdapter provider plug-ins
  +-------------------------- Ledger + valuation services
          |
          v
PostgreSQL + Flyway migrations

Background worker (next stage): broker sync, Google incremental sync,
retry/outbox processing, price refresh and reconciliation.
```

## Data principles
- Ledger is the source of truth. Never overwrite historical BUY/SELL prices with market prices.
- Holdings are calculated from signed quantities and transactions. Average cost and realized P&L require a chosen accounting method (FIFO or weighted average); decide explicitly before reporting tax-grade figures.
- Separate asset class from instrument symbol and broker account.
- Persist provider IDs and idempotency keys for API imports.
- Preserve raw imported payloads with restricted access for reconciliation.
- Keep Google Calendar events mirrored with Google event ID + ETag; use incremental sync tokens and an outbox to avoid sync loops.
- For Sheets, operate only on a user-selected spreadsheet/tab/range and show a preview before writes.
- Use user_id ownership on every row and enforce it in service/repository queries and database row-level security where available.

## Security work required before production
The included security config deliberately permits API access for local scaffolding. Replace it with secure user authentication, owner-derived user IDs, strict authorization, CSRF-safe session/JWT strategy, encrypted OAuth token vault, key rotation, audit trail, request validation, rate limits and HTTPS. Never trust a user_id sent in a request body.
