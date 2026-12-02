/* =====================================================================
   V100 - Life & money workspace tables (Microsoft SQL Server / Flyway)

   Idempotent: every CREATE TABLE is guarded with IF OBJECT_ID(...) IS NULL,
   so an existing table is skipped instead of raising error 2714
   ("There is already an object named ... in the database").

   Rename the version prefix if V100 is below your latest applied migration.
   No GO separators; one semicolon per guarded block, after END.
   ===================================================================== */

IF OBJECT_ID(N'dbo.routine_block', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.routine_block (
        id          uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id    varchar(100)     NOT NULL,
        day_of_week varchar(10)      NOT NULL,
        start_time  varchar(5)       NOT NULL,
        end_time    varchar(5)       NOT NULL,
        minutes     int              NULL,
        activity    nvarchar(200)    NULL,
        category    nvarchar(80)     NULL,
        details     nvarchar(1000)   NULL,
        sort_order  int              NULL
    )
END;

IF OBJECT_ID(N'dbo.workout_plan', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workout_plan (
        id           uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id     varchar(100)     NOT NULL,
        session_code varchar(20)      NOT NULL,
        day_of_week  varchar(10)      NOT NULL,
        session_name nvarchar(120)    NOT NULL,
        start_time   varchar(5)       NULL,
        duration_min int              NULL,
        met          decimal(5,2)     NULL,
        session_type varchar(20)      NULL
    )
END;

IF OBJECT_ID(N'dbo.workout_exercise', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workout_exercise (
        id           uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id     varchar(100)     NOT NULL,
        session_code varchar(20)      NOT NULL,
        exercise     nvarchar(300)    NOT NULL,
        phase1       nvarchar(200)    NULL,
        phase2       nvarchar(200)    NULL,
        phase3       nvarchar(200)    NULL,
        cue          nvarchar(600)    NULL,
        sort_order   int              NULL
    )
END;

IF OBJECT_ID(N'dbo.workout_log', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.workout_log (
        id           uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id     varchar(100)     NOT NULL,
        log_date     date             NOT NULL,
        session_name nvarchar(120)    NOT NULL,
        duration_min int              NULL,
        kcal         int              NULL,
        notes        nvarchar(500)    NULL
    )
END;

IF OBJECT_ID(N'dbo.meal_plan', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.meal_plan (
        id         uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id   varchar(100)     NOT NULL,
        day_type   varchar(20)      NOT NULL,
        meal       nvarchar(100)    NOT NULL,
        meal_time  varchar(20)      NULL,
        food       nvarchar(500)    NULL,
        notes      nvarchar(600)    NULL,
        kcal       int              NULL,
        protein    int              NULL,
        sort_order int              NULL
    )
END;

IF OBJECT_ID(N'dbo.meal_log', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.meal_log (
        id       uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id varchar(100)     NOT NULL,
        log_date date             NOT NULL,
        meal     nvarchar(100)    NOT NULL,
        food     nvarchar(500)    NULL,
        kcal     int              NULL,
        protein  int              NULL,
        notes    nvarchar(300)    NULL
    )
END;

IF OBJECT_ID(N'dbo.todo_item', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.todo_item (
        id        uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id  varchar(100)     NOT NULL,
        title     nvarchar(300)    NOT NULL,
        notes     nvarchar(1000)   NULL,
        due_date  date             NULL,
        priority  varchar(10)      NULL,
        category  nvarchar(80)     NULL,
        done      bit              NOT NULL DEFAULT 0
    )
END;

IF OBJECT_ID(N'dbo.habit_definition', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.habit_definition (
        id         uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id   varchar(100)     NOT NULL,
        name       nvarchar(200)    NOT NULL,
        sort_order int              NULL
    )
END;

IF OBJECT_ID(N'dbo.habit_check', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.habit_check (
        id       uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id varchar(100)     NOT NULL,
        habit_id uniqueidentifier NOT NULL,
        log_date date             NOT NULL,
        CONSTRAINT uq_habit_check UNIQUE (owner_id, habit_id, log_date)
    )
END;

IF OBJECT_ID(N'dbo.body_measurement', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.body_measurement (
        id           uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id     varchar(100)     NOT NULL,
        measure_date date             NOT NULL,
        weight_kg    decimal(6,2)     NULL,
        waist_cm     decimal(6,2)     NULL,
        max_pushups  int              NULL,
        plank_sec    int              NULL,
        max_pullups  int              NULL,
        notes        nvarchar(500)    NULL
    )
END;

IF OBJECT_ID(N'dbo.money_account', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.money_account (
        id              uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id        varchar(100)     NOT NULL,
        name            nvarchar(120)    NOT NULL,
        account_type    varchar(20)      NOT NULL,
        opening_balance decimal(18,2)    NOT NULL DEFAULT 0
    )
END;

IF OBJECT_ID(N'dbo.money_transaction', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.money_transaction (
        id            uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id      varchar(100)     NOT NULL,
        tx_date       date             NOT NULL,
        kind          varchar(10)      NOT NULL,
        amount        decimal(18,2)    NOT NULL,
        account_id    uniqueidentifier NOT NULL,
        to_account_id uniqueidentifier NULL,
        category      nvarchar(80)     NULL,
        description   nvarchar(300)    NULL
    )
END;

IF OBJECT_ID(N'dbo.budget', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.budget (
        id            uniqueidentifier NOT NULL PRIMARY KEY,
        owner_id      varchar(100)     NOT NULL,
        budget_month  varchar(7)       NOT NULL,
        category      nvarchar(80)     NOT NULL,
        limit_amount  decimal(18,2)    NOT NULL
    )
END;

IF NOT EXISTS (SELECT 1 FROM sys.indexes
               WHERE name = N'ix_money_tx_date'
                 AND object_id = OBJECT_ID(N'dbo.money_transaction'))
BEGIN
    CREATE INDEX ix_money_tx_date ON dbo.money_transaction (owner_id, tx_date)
END;