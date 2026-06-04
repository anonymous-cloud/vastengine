import { query } from './pool.js'
import dotenv from 'dotenv'

dotenv.config()

const migrations = [
  {
    version: 1,
    name: 'create_files_table',
    sql: `
      CREATE TABLE IF NOT EXISTS files (
        id          SERIAL PRIMARY KEY,
        uuid        UUID NOT NULL DEFAULT gen_random_uuid(),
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
    `,
  },
  {
    version: 2,
    name: 'create_schema_migrations_table',
    sql: `
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version     INTEGER PRIMARY KEY,
        name        TEXT NOT NULL,
        applied_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `,
  },
  // Future: add users, jobs, analytics tables here
]

async function migrate() {
  console.log('[Migrate] Starting database migrations...')

  try {
    // Create migrations table first
    await query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version     INTEGER PRIMARY KEY,
        name        TEXT NOT NULL,
        applied_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `)

    for (const migration of migrations) {
      const exists = await query(
        'SELECT 1 FROM schema_migrations WHERE version = $1',
        [migration.version]
      )

      if (exists.rows.length === 0) {
        console.log(`[Migrate] Applying v${migration.version}: ${migration.name}`)
        await query('BEGIN')
        try {
          await query(migration.sql)
          await query(
            'INSERT INTO schema_migrations (version, name) VALUES ($1, $2)',
            [migration.version, migration.name]
          )
          await query('COMMIT')
          console.log(`[Migrate] ✓ v${migration.version} applied`)
        } catch (err) {
          await query('ROLLBACK')
          throw err
        }
      } else {
        console.log(`[Migrate] - v${migration.version} already applied`)
      }
    }

    console.log('[Migrate] All migrations complete.')
    process.exit(0)
  } catch (err) {
    console.error('[Migrate] Migration failed:', err)
    process.exit(1)
  }
}

migrate()
