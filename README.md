# Investment Tracker — React + Spring Boot

A cloud-ready starter for a manually maintained investment ledger, with extension points for broker APIs and Google Calendar/Sheets.

## Stack
- React + TypeScript + Vite
- Java 21, Spring Boot 3, Spring Data JPA, Spring Security
- PostgreSQL + Flyway
- Google OAuth2 / Calendar / Sheets integration foundation
- Docker Compose for local PostgreSQL

## Current scope
- Manual investment transaction entry (BUY, SELL, DIVIDEND, DEPOSIT, WITHDRAWAL, FEE), with transaction deletion
- Instrument master for equities, ETFs, mutual funds, bonds, fixed income, cash, F&O, commodities, REITs/InvITs, crypto and other assets
- Broker/account label stored with each transaction (Groww, Zerodha, Angel One, etc.)
- Portfolio summary and holdings are derived from the transaction ledger using an initial weighted-average-cost calculation
- Manual latest-price updates from the Holdings screen; market-price provider interface later
- Broker integration interfaces and provider registry; no live broker calls or order placement included
- Google OAuth registration/scopes foundation plus Calendar and Sheets service extension points

## Run locally
1. Install Java 21, Maven, Node 20+, Docker.
2. Copy `backend/.env.example` to `backend/.env` and set DB credentials. Configure environment variables in your shell or IDE.
3. Start PostgreSQL: `docker compose up -d postgres`
4. Backend: `cd backend && mvn spring-boot:run`
5. Frontend: `cd frontend && npm install && npm run dev`. To configure the API address, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_HOST` (an IP address or hostname) and `VITE_API_PORT`.
6. Open http://localhost:5173. By default, the API address is http://localhost:8080/api.

This is a development starter, not a deployed production service. Add real authentication, authorization, validation, audit logging, rate limiting, secrets management, tests and operational monitoring before exposing it publicly. Never put broker tokens, Google client secrets, DB passwords or signing keys in React/browser code or in chat.

## Manual-first workflow
1. Create an investment account (e.g. Groww, Zerodha, Angel One, MF Central, direct).
2. Create an instrument (e.g. NSE:RELIANCE, scheme name, bond).
3. Enter BUY/SELL transactions with date, quantity, price, fees and optional strategy/notes.
4. Update the instrument's latest price manually.
5. Dashboard and holdings should be computed from the ledger, not from hand-edited totals.

## API extension plan
Implement each broker as a `BrokerAdapter` in `backend/src/main/java/com/example/investments/integration/broker/`. Use read-only import first:
- OAuth/token lifecycle (if supported)
- fetch accounts, instruments, orders/trades, holdings and positions
- normalize into the common transaction model
- persist provider event IDs and sync cursors for idempotency
- keep raw provider payloads in a restricted audit table
- reconcile imported rows before enabling automatic imports

No broker order placement is implemented or intended for the initial release.

## Google integration plan
- OAuth credentials are server-side only.
- Calendar: incremental sync token, webhook/polling worker, event mapping, outbox for app-to-calendar writes, ETag conflict detection.
- Sheets: user chooses spreadsheet + tab + range; import/export only that range. Do not silently overwrite a whole workbook.
- Use a background worker for recurring sync and retries. The current Google service classes are extension points, not a complete sync engine.

## Workbook mapping
See `docs/WORKBOOK_MAPPING.md` for how the supplied Trading Journal workbook maps into the ledger and what should not be imported as transactions.

## Implemented in v0.2
- Overview cards for open cost basis, market value, unrealized P&L and realized P&L
- Manual account creation for Groww, Zerodha, Angel One, MF Central, direct and other
- Transaction list with delete confirmation
- Holdings view with manual price update
- Backend portfolio summary endpoint (`GET /api/portfolio/summary`)
- Transaction update endpoint (`PUT /api/transactions/{id}`) and delete endpoint (`DELETE /api/transactions/{id}`)

The current portfolio calculation is a basic weighted-average-cost model for BUY/SELL transactions. It is an indicative tracking calculation, not a tax calculation. Cashflow, dividend and fee accounting and a configurable FIFO/weighted-average policy are follow-up work.
