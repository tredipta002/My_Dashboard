# Next implementation milestones

1. Authentication and per-user tenant isolation (remove development `local-user`).
2. Complete CRUD: accounts, instruments, transactions; edit/delete with audit history.
3. Ledger calculations: holdings by asset class/account, weighted-average or FIFO cost, realized/unrealized P&L, cashflows, XIRR.
4. Workbook import wizard with preview, duplicate detection, formula handling and row-level validation.
5. Google OAuth token encryption, Calendar incremental sync + outbox, Sheets selected-range import/export.
6. Read-only broker adapters for Zerodha, Groww and Angel One; normalize trades and reconcile before import.
7. Market data provider interface and price refresh job.
8. Tests, Docker images, CI/CD, observability, backups and cloud deployment.
