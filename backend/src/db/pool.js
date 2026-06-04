import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
})

pool.on('connect', () => {
  if (process.env.NODE_ENV !== 'production') {
    console.log('[DB] New connection established')
  }
})

pool.on('error', (err) => {
  console.error('[DB] Unexpected error on idle client:', err)
})

export const query = (text, params) => pool.query(text, params)

export const getClient = () => pool.connect()

export default pool
