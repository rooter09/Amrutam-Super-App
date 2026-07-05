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

-- FTS5 virtual table for doctor name/specialty search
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
