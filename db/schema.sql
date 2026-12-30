CREATE TABLE IF NOT EXISTS admins (
  id            SERIAL PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS services (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  icon        TEXT NOT NULL DEFAULT 'code',
  summary     TEXT NOT NULL,
  description TEXT NOT NULL,
  features    TEXT[] NOT NULL DEFAULT '{}',
  sort_order  INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS technologies (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  category   TEXT NOT NULL,
  icon       TEXT NOT NULL DEFAULT '',
  sort_order INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  category    TEXT NOT NULL,
  summary     TEXT NOT NULL,
  body        TEXT NOT NULL DEFAULT '',
  tech        TEXT[] NOT NULL DEFAULT '{}',
  image       TEXT NOT NULL DEFAULT '',
  live_url    TEXT NOT NULL DEFAULT '',
  github_url  TEXT NOT NULL DEFAULT '',
  is_sample   BOOLEAN NOT NULL DEFAULT FALSE,
  published   BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order  INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS testimonials (
  id           SERIAL PRIMARY KEY,
  client_name  TEXT NOT NULL,
  company      TEXT NOT NULL DEFAULT '',
  project_type TEXT NOT NULL,
  feedback     TEXT NOT NULL,
  rating       INT  NOT NULL CHECK (rating BETWEEN 1 AND 5),
  is_demo      BOOLEAN NOT NULL DEFAULT FALSE,
  published    BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS posts (
  id         SERIAL PRIMARY KEY,
  slug       TEXT NOT NULL UNIQUE,
  title      TEXT NOT NULL,
  category   TEXT NOT NULL,
  excerpt    TEXT NOT NULL,
  body       TEXT NOT NULL,
  published  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS inquiries (
  id           SERIAL PRIMARY KEY,
  full_name    TEXT NOT NULL,
  email        TEXT NOT NULL,
  phone        TEXT NOT NULL,
  company      TEXT NOT NULL DEFAULT '',
  project_type TEXT NOT NULL,
  platform     TEXT NOT NULL,
  budget       TEXT NOT NULL,
  description  TEXT NOT NULL,
  timeline     TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'new',
  notes        TEXT NOT NULL DEFAULT '',
  email_status TEXT NOT NULL DEFAULT 'pending',
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
