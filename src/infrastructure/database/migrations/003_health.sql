-- 003_health.sql: Health Records module

CREATE TABLE IF NOT EXISTS health_records (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  type            TEXT NOT NULL,          -- 'prescription'|'lab_report'|'imaging'|'vaccination'
  title           TEXT NOT NULL,
  description     TEXT,
  document_uri    TEXT,                   -- local file path after download
  document_url    TEXT,                   -- remote URL
  record_date     TEXT NOT NULL,
  doctor_id       TEXT,
  is_optimistic   INTEGER DEFAULT 0,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_health_user ON health_records(user_id);
CREATE INDEX idx_health_type ON health_records(type);
CREATE INDEX idx_health_date ON health_records(record_date DESC);

CREATE TABLE IF NOT EXISTS vitals (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  type            TEXT NOT NULL,          -- 'blood_pressure'|'weight'|'glucose'|'spo2'
  value           TEXT NOT NULL,          -- JSON for multi-value (e.g. {sys: 120, dia: 80})
  unit            TEXT,
  recorded_at     TEXT NOT NULL,
  is_optimistic   INTEGER DEFAULT 0,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_vitals_user_type ON vitals(user_id, type);

-- Sync Queue table (persisted even across app restarts)

CREATE TABLE IF NOT EXISTS sync_queue (
  id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  operation_type  TEXT NOT NULL,          -- 'BOOK_APPOINTMENT'|'CREATE_ORDER'|etc
  payload         TEXT NOT NULL,          -- JSON
  retry_count     INTEGER DEFAULT 0,
  max_retries     INTEGER DEFAULT 5,
  status          TEXT DEFAULT 'pending', -- 'pending'|'in_flight'|'failed'
  created_at      TEXT NOT NULL,
  last_attempted_at TEXT
);
