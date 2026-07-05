-- 002_shop.sql: Shop module

CREATE TABLE IF NOT EXISTS products (
  id              TEXT PRIMARY KEY,
  name            TEXT NOT NULL,
  description     TEXT,
  category_id     TEXT,
  price           REAL NOT NULL,
  discounted_price REAL,
  stock_quantity  INTEGER DEFAULT 0,
  images          TEXT,                   -- JSON array
  tags            TEXT,                   -- JSON array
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
  items           TEXT NOT NULL,          -- JSON snapshot of cart at purchase
  total_amount    REAL NOT NULL,
  address         TEXT,
  is_optimistic   INTEGER DEFAULT 0,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL
);
CREATE INDEX idx_orders_user ON orders(user_id);
