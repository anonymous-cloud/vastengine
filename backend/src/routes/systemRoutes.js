import { Router } from 'express'
import { query } from '../db/pool.js'

const router = Router()

router.get('/health', async (_req, res) => {
  let dbStatus = 'ok'
  let dbLatency = null

  try {
    const start = Date.now()
    await query('SELECT 1')
    dbLatency = Date.now() - start
  } catch {
    dbStatus = 'error'
  }

  return res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      api: 'ok',
      database: dbStatus,
      dbLatencyMs: dbLatency,
    },
  })
})

export default router
