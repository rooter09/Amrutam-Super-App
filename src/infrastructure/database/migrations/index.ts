// Metro has no raw-text loader configured for `.sql` files, so the migration
// runner in db.ts needs these as string constants. Keep each one byte-for-byte
// identical to its sibling `.sql` file — those files are the readable source
// of truth for schema review/tooling.

export const MIGRATION_001 = `
CREATE TABLE IF NOT EXISTS doctors (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  specialty       TEXT NOT NULL,
  qualification   TEXT,
  experience_years INTEGER,
  rating          REAL DEFAULT 0,
  review_count    INTEGER DEFAULT 0,
  consultation_fee REAL,
  avatar_url      TEXT,
  is_available    INTEGER DEFAULT 1,
  languages       TEXT,
  updated_at      TEXT NOT NULL,
  synced_at       TEXT
);
CREATE INDEX idx_doctors_specialty ON doctors(specialty);
CREATE INDEX idx_doctors_rating ON doctors(rating DESC);
CREATE INDEX idx_doctors_updated_at ON doctors(updated_at);

CREATE TABLE IF NOT EXISTS appointments (
  id              TEXT PRIMARY KEY,
  doctor_id       TEXT NOT NULL,
  user_id         TEXT NOT NULL,
  slot_time       TEXT NOT NULL,
  status          TEXT NOT NULL,
  is_optimistic   INTEGER DEFAULT 0,
  notes           TEXT,
  updated_at      TEXT NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);
CREATE INDEX idx_appointments_user ON appointments(user_id);
CREATE INDEX idx_appointments_status ON appointments(status);

CREATE TABLE IF NOT EXISTS doctor_slots (
  id              TEXT PRIMARY KEY,
  doctor_id       TEXT NOT NULL,
  slot_time       TEXT NOT NULL,
  is_booked       INTEGER DEFAULT 0,
  updated_at      TEXT NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);
CREATE INDEX idx_doctor_slots_doctor ON doctor_slots(doctor_id);
CREATE INDEX idx_doctor_slots_time ON doctor_slots(slot_time);

CREATE TABLE IF NOT EXISTS reviews (
  id              TEXT PRIMARY KEY,
  doctor_id       TEXT NOT NULL,
  user_id         TEXT,
  user_name       TEXT NOT NULL,
  rating          REAL NOT NULL,
  comment         TEXT,
  created_at      TEXT NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);
CREATE INDEX idx_reviews_doctor ON reviews(doctor_id);

CREATE VIRTUAL TABLE IF NOT EXISTS doctors_fts USING fts5(
  id UNINDEXED,
  name,
  specialty,
  content='doctors',
  content_rowid='rowid'
);
CREATE TRIGGER IF NOT EXISTS doctors_ai AFTER INSERT ON doctors BEGIN
  INSERT INTO doctors_fts(rowid, id, name, specialty) VALUES (new.rowid, new.id, new.name, new.specialty);
END;
CREATE TRIGGER IF NOT EXISTS doctors_ad AFTER DELETE ON doctors BEGIN
  INSERT INTO doctors_fts(doctors_fts, rowid, id, name, specialty) VALUES('delete', old.rowid, old.id, old.name, old.specialty);
END;
CREATE TRIGGER IF NOT EXISTS doctors_au AFTER UPDATE ON doctors BEGIN
  INSERT INTO doctors_fts(doctors_fts, rowid, id, name, specialty) VALUES('delete', old.rowid, old.id, old.name, old.specialty);
  INSERT INTO doctors_fts(rowid, id, name, specialty) VALUES (new.rowid, new.id, new.name, new.specialty);
END;
`;

export const MIGRATION_002 = `
CREATE TABLE IF NOT EXISTS products (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  description     TEXT,
  category_id     TEXT,
  price           REAL NOT NULL,
  discounted_price REAL,
  stock_quantity  INTEGER DEFAULT 0,
  images          TEXT,
  tags            TEXT,
  ingredients     TEXT,
  rating          REAL DEFAULT 0,
  is_active       INTEGER DEFAULT 1,
  updated_at      TEXT NOT NULL,
  synced_at       TEXT
);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_name ON products(name);
CREATE INDEX idx_products_price ON products(price);

CREATE TABLE IF NOT EXISTS categories (
  id   TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  status          TEXT NOT NULL,
  items           TEXT NOT NULL,
  total_amount    REAL NOT NULL,
  address         TEXT,
  is_optimistic   INTEGER DEFAULT 0,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_orders_user ON orders(user_id);
`;

export const MIGRATION_003 = `
CREATE TABLE IF NOT EXISTS health_records (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL,
  type            TEXT NOT NULL,
  title           TEXT NOT NULL,
  description     TEXT,
  document_uri    TEXT,
  document_url    TEXT,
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
  type            TEXT NOT NULL,
  value           TEXT NOT NULL,
  unit            TEXT,
  recorded_at     TEXT NOT NULL,
  is_optimistic   INTEGER DEFAULT 0,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_vitals_user_type ON vitals(user_id, type);

CREATE TABLE IF NOT EXISTS sync_queue (
  id              TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  operation_type  TEXT NOT NULL,
  payload         TEXT NOT NULL,
  retry_count     INTEGER DEFAULT 0,
  max_retries     INTEGER DEFAULT 5,
  status          TEXT DEFAULT 'pending',
  created_at      TEXT NOT NULL,
  last_attempted_at TEXT
);
`;

export const MIGRATION_004 = `
ALTER TABLE doctors ADD COLUMN gender TEXT;
ALTER TABLE doctors ADD COLUMN consultation_types TEXT;

CREATE INDEX idx_doctors_gender ON doctors(gender);
`;
