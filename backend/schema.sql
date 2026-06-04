-- VastEngine Database Schema — v1.0.0
-- Run via: psql $DATABASE_URL -f schema.sql
-- Or use: npm run migrate

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─── Files ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS files (
  id            SERIAL PRIMARY KEY,
  uuid          UUID NOT NULL DEFAULT gen_random_uuid(),
  original_name TEXT NOT NULL,
  stored_name   TEXT NOT NULL,
  mime_type     TEXT,
  size          BIGINT NOT NULL DEFAULT 0,
  path          TEXT NOT NULL,
  metadata      JSONB DEFAULT '{}',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_files_uuid        ON files(uuid);
CREATE INDEX IF NOT EXISTS idx_files_created_at  ON files(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_files_mime_type   ON files(mime_type);

-- ─── Schema Migrations Tracker ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS schema_migrations (
  version     INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  applied_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Future Tables (V2+) ──────────────────────────────────────────────────────
-- CREATE TABLE users ( ... );
-- CREATE TABLE jobs ( ... );
-- CREATE TABLE audit_logs ( ... );
-- CREATE TABLE analytics_events ( ... );

-- ─── Auto-update updated_at ───────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER files_updated_at
  BEFORE UPDATE ON files
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();
