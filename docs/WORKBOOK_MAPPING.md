# Mapping from supplied Trading Journal.xlsx

The workbook contains a `Trading Journal` sheet with columns for stock, sector/industry, demat account, buy date, buy price, quantity, buy value, CMP, current value, gain %, days held, strategy, target price and potential gain. It also contains `Current Trade Summary`, `Deamt_ledger`, `MF Holding`, `Dashboard`, `V200 companies`, `All NSE Companies (till 2025)`, `V40 & V40Next` and `AMFI_Data`.

## Import into the app
- Each genuine purchase/sale should become a row in `investment_transaction`.
- `Stock` maps to `instrument.symbol`; sector, broad sector, industry and ISIN should be optional instrument metadata columns added in a later migration.
- `Demat Account` maps to `investment_account.name` and `broker`.
- `Buy Date`, `Buy Price`, `Qty` map to trade date, unit price and quantity for BUY.
- Add explicit SELL transactions for disposals; do not infer sales solely from summary tabs.
- `Strategy Name` maps to transaction.strategy.
- CMP maps to instrument.latest_price with price_as_of; it is a current snapshot, not a transaction price.
- Mutual fund scheme rows map to MUTUAL_FUND instruments and BUY transactions using units and buy NAV.
- `Current Trade Summary`, `Dashboard`, `Deamt_ledger` totals and profit formulas are derived/reporting views, not source transactions to import.
- `AMFI_Data`, company universe and V200 lists are reference datasets, not holdings.
- Formula cells (including GOOGLEFINANCE and VLOOKUP) should not be imported as authoritative values. Import source values only after validating them.

The workbook contains formula-driven and cached/fallback market values. Validate all historical rows and duplicates before import; keep original workbook unchanged as the audit source.
