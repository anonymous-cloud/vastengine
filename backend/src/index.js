import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import path from 'path'

import fileRoutes from './routes/fileRoutes.js'
import systemRoutes from './routes/systemRoutes.js'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001

// ─── Security ────────────────────────────────────────────────────────────────
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))

// ─── CORS ────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || 'http://localhost:5173',
      'http://localhost:4173',
    ],
    methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
)

// ─── Rate Limiting ───────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
})
app.use('/api/', limiter)

// ─── Parsing & Logging ───────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api', systemRoutes)
app.use('/api/files', fileRoutes)

// ─── Root ────────────────────────────────────────────────────────────────────
app.get('/', (_req, res) => {
  res.json({
    service: 'VastEngine API',
    version: '1.0.0',
    docs: 'https://github.com/yourhandle/vastengine',
    endpoints: {
      health: 'GET /api/health',
      upload: 'POST /api/files/upload',
      list: 'GET /api/files',
      get: 'GET /api/files/:id',
      delete: 'DELETE /api/files/:id',
      stats: 'GET /api/files/stats',
    },
  })
})

// ─── Error Handling ──────────────────────────────────────────────────────────
app.use(notFoundHandler)
app.use(errorHandler)

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════╗
║         VastEngine API v1.0.0            ║
╠══════════════════════════════════════════╣
║  Port    : ${PORT}                           ║
║  Env     : ${(process.env.NODE_ENV || 'development').padEnd(12)}                ║
║  Health  : http://localhost:${PORT}/api/health ║
╚══════════════════════════════════════════╝
  `)
})

export default app
