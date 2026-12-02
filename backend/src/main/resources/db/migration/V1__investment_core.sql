/* =====================================================================
   V1 - Investment core schema (Microsoft SQL Server / Spring Boot Flyway)

   Idempotent: every CREATE TABLE is guarded with IF OBJECT_ID(...) IS NULL,
   so the migration is a no-op when the table already exists.
   Safe against tables previously created by Hibernate ddl-auto or by a
   manual run against an existing database.

   Notes for Flyway:
     - No GO batch separators (Flyway sends SQL through JDBC; GO is a
       client-tool directive and produces "Incorrect syntax near 'GO'").
     - Each guarded block contains exactly one statement, terminated by a
       single semicolon after END, so no Flyway version can mis-split it.
     - The guard only checks existence. It does not verify that an existing
       table has the expected columns, so a stale table is left untouched.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. investment_account
   --------------------------------------------------------------------- */
IF OBJECT_ID(N'dbo.investment_account', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.investment_account (
        id                uniqueidentifier NOT NULL
                          CONSTRAINT df_investment_account_id DEFAULT NEWSEQUENTIALID()
                          CONSTRAINT pk_investment_account PRIMARY KEY,
        owner_id          nvarchar(120)     NOT NULL,
        name              nvarchar(120)     NOT NULL,
        broker            nvarchar(60)      NOT NULL,
        account_reference nvarchar(120)     NULL,
        currency          char(3)           NOT NULL
                          CONSTRAINT df_investment_account_currency DEFAULT ('INR'),
        created_at        datetimeoffset(7) NOT NULL
                          CONSTRAINT df_investment_account_created_at DEFAULT (SYSDATETIMEOFFSET())
    )
END;

/* ---------------------------------------------------------------------
   2. instrument
   --------------------------------------------------------------------- */
IF OBJECT_ID(N'dbo.instrument', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.instrument (
        id            uniqueidentifier  NOT NULL
                      CONSTRAINT df_instrument_id DEFAULT NEWSEQUENTIALID()
                      CONSTRAINT pk_instrument PRIMARY KEY,
        owner_id      nvarchar(120)     NOT NULL,
        symbol        nvarchar(80)      NULL,
        name          nvarchar(240)     NOT NULL,
        asset_class   nvarchar(40)      NOT NULL,
        exchange      nvarchar(40)      NULL,
        isin          nvarchar(20)      NULL,
        currency      char(3)           NOT NULL
                      CONSTRAINT df_instrument_currency DEFAULT ('INR'),
        latest_price  decimal(22,6)     NULL,
        price_as_of   datetimeoffset(7) NULL,
        created_at    datetimeoffset(7) NOT NULL
                      CONSTRAINT df_instrument_created_at DEFAULT (SYSDATETIMEOFFSET())
    )
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE name = N'idx_instrument_owner'
                 AND object_id = OBJECT_ID(N'dbo.instrument'))
BEGIN
    CREATE INDEX idx_instrument_owner ON dbo.instrument (owner_id)
END;

/* ---------------------------------------------------------------------
   3. investment_transaction
   --------------------------------------------------------------------- */
IF OBJECT_ID(N'dbo.investment_transaction', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.investment_transaction (
        id                      uniqueidentifier  NOT NULL
                                CONSTRAINT df_tx_id DEFAULT NEWSEQUENTIALID()
                                CONSTRAINT pk_investment_transaction PRIMARY KEY,
        owner_id                nvarchar(120)     NOT NULL,
        account_id              uniqueidentifier  NULL,
        instrument_id           uniqueidentifier  NULL,
        transaction_type        nvarchar(20)      NOT NULL,
        trade_date              date              NOT NULL,
        quantity                decimal(22,8)     NOT NULL CONSTRAINT df_tx_quantity   DEFAULT (0),
        unit_price              decimal(22,6)     NOT NULL CONSTRAINT df_tx_unit_price DEFAULT (0),
        fees                    decimal(22,6)     NOT NULL CONSTRAINT df_tx_fees       DEFAULT (0),
        taxes                   decimal(22,6)     NOT NULL CONSTRAINT df_tx_taxes      DEFAULT (0),
        currency                char(3)           NOT NULL CONSTRAINT df_tx_currency   DEFAULT ('INR'),
        strategy                nvarchar(120)     NULL,
        notes                   nvarchar(max)     NULL,
        external_provider       nvarchar(60)      NULL,
        external_transaction_id nvarchar(160)     NULL,
        created_at              datetimeoffset(7) NOT NULL
                                CONSTRAINT df_tx_created_at DEFAULT (SYSDATETIMEOFFSET()),
        CONSTRAINT fk_tx_account
            FOREIGN KEY (account_id) REFERENCES dbo.investment_account (id),
        CONSTRAINT fk_tx_instrument
            FOREIGN KEY (instrument_id) REFERENCES dbo.instrument (id)
    )
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE name = N'idx_tx_owner_date'
                 AND object_id = OBJECT_ID(N'dbo.investment_transaction'))
BEGIN
    CREATE INDEX idx_tx_owner_date ON dbo.investment_transaction (owner_id, trade_date DESC)
END;

/* Uniqueness of the external (imported) transaction id.
   A UNIQUE constraint would not match the original semantics: SQL Server
   treats NULLs as equal, so rows without a provider/id would collide.
   A filtered index reproduces the Postgres rule (NULLs are ignored). */
IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE name = N'uq_external_tx'
                 AND object_id = OBJECT_ID(N'dbo.investment_transaction'))
BEGIN
    CREATE UNIQUE INDEX uq_external_tx
        ON dbo.investment_transaction (owner_id, external_provider, external_transaction_id)
        WHERE external_provider IS NOT NULL
          AND external_transaction_id IS NOT NULL
END;

/* ---------------------------------------------------------------------
   4. integration_connection
   --------------------------------------------------------------------- */
IF OBJECT_ID(N'dbo.integration_connection', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.integration_connection (
        id                      uniqueidentifier  NOT NULL
                                CONSTRAINT df_integration_id DEFAULT NEWSEQUENTIALID()
                                CONSTRAINT pk_integration_connection PRIMARY KEY,
        owner_id                nvarchar(120)     NOT NULL,
        provider                nvarchar(40)      NOT NULL,
        status                  nvarchar(20)      NOT NULL
                                CONSTRAINT df_integration_status DEFAULT ('DISCONNECTED'),
        encrypted_access_token  nvarchar(max)     NULL,
        encrypted_refresh_token nvarchar(max)     NULL,
        token_expires_at        datetimeoffset(7) NULL,
        scopes                  nvarchar(max)     NULL,
        sync_cursor             nvarchar(max)     NULL,
        created_at              datetimeoffset(7) NOT NULL
                                CONSTRAINT df_integration_created_at DEFAULT (SYSDATETIMEOFFSET()),
        updated_at              datetimeoffset(7) NOT NULL
                                CONSTRAINT df_integration_updated_at DEFAULT (SYSDATETIMEOFFSET()),
        CONSTRAINT uq_integration_owner_provider UNIQUE (owner_id, provider)
    )
END;

/* ---------------------------------------------------------------------
   5. google_calendar_event
   --------------------------------------------------------------------- */
IF OBJECT_ID(N'dbo.google_calendar_event', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.google_calendar_event (
        id              uniqueidentifier  NOT NULL
                        CONSTRAINT df_gcal_id DEFAULT NEWSEQUENTIALID()
                        CONSTRAINT pk_google_calendar_event PRIMARY KEY,
        owner_id        nvarchar(120)     NOT NULL,
        google_event_id nvarchar(240)     NOT NULL,
        etag            nvarchar(240)     NULL,
        payload         nvarchar(max)     NOT NULL,
        synced_at       datetimeoffset(7) NOT NULL
                        CONSTRAINT df_gcal_synced_at DEFAULT (SYSDATETIMEOFFSET()),
        CONSTRAINT uq_gcal_owner_event UNIQUE (owner_id, google_event_id),
        CONSTRAINT ck_gcal_payload_json CHECK (ISJSON(payload) = 1)
    )
END;

/* ---------------------------------------------------------------------
   6. google_sync_outbox
   --------------------------------------------------------------------- */
IF OBJECT_ID(N'dbo.google_sync_outbox', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.google_sync_outbox (
        id              uniqueidentifier  NOT NULL
                        CONSTRAINT df_outbox_id DEFAULT NEWSEQUENTIALID()
                        CONSTRAINT pk_google_sync_outbox PRIMARY KEY,
        owner_id        nvarchar(120)     NOT NULL,
        action          nvarchar(20)      NOT NULL,
        resource_id     nvarchar(240)     NOT NULL,
        payload         nvarchar(max)     NOT NULL,
        status          nvarchar(20)      NOT NULL
                        CONSTRAINT df_outbox_status DEFAULT ('PENDING'),
        attempts        int               NOT NULL CONSTRAINT df_outbox_attempts DEFAULT (0),
        next_attempt_at datetimeoffset(7) NOT NULL
                        CONSTRAINT df_outbox_next_attempt DEFAULT (SYSDATETIMEOFFSET()),
        created_at      datetimeoffset(7) NOT NULL
                        CONSTRAINT df_outbox_created_at DEFAULT (SYSDATETIMEOFFSET()),
        CONSTRAINT ck_outbox_payload_json CHECK (ISJSON(payload) = 1)
    )
END;

/* Optional: the original script had no index here, but the sync worker's poll
   query (status = 'PENDING' AND next_attempt_at <= now) benefits from one.
   Drop the surrounding comment markers to enable it. */
/*
IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE name = N'idx_outbox_pending'
                 AND object_id = OBJECT_ID(N'dbo.google_sync_outbox'))
BEGIN
    CREATE INDEX idx_outbox_pending
        ON dbo.google_sync_outbox (next_attempt_at)
        INCLUDE (owner_id)
        WHERE status = 'PENDING'
END;
*/