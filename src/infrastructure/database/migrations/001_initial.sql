-- 001_initial.sql: Consultation module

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
  is_available    INTEGER DEFAULT 1,      -- boolean (0/1 in SQLite)
  languages       TEXT,                   -- JSON array stored as string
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
  status          TEXT NOT NULL,          -- 'pending'|'confirmed'|'cancelled'|'completed'
  is_optimistic   INTEGER DEFAULT 0,      -- 1 = not yet synced to server
  notes           TEXT,
  updated_at      TEXT NOT NULL,
  FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);
CREATE INDEX idx_appointments_user ON appointments(user_id);
CREATE INDEX idx_appointments_status ON appointments(status);
