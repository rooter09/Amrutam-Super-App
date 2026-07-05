-- 004_doctor_filters.sql: additional doctor columns needed for filtering (Consultation module)

ALTER TABLE doctors ADD COLUMN gender TEXT;
ALTER TABLE doctors ADD COLUMN consultation_types TEXT; -- JSON array stored as string, same convention as `languages`

CREATE INDEX idx_doctors_gender ON doctors(gender);
