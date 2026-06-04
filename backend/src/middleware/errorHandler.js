/**
 * Global error handler — must be the last middleware registered.
 */
export function errorHandler(err, req, res, _next) {
  console.error(`[Error] ${req.method} ${req.path}:`, err.message)

  // Multer errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      error: `File too large. Maximum size is ${process.env.MAX_FILE_SIZE_MB || 100}MB.`,
    })
  }

  if (err.message === 'Executable files are not allowed') {
    return res.status(400).json({ error: err.message })
  }

  // Postgres errors
  if (err.code === '23505') {
    return res.status(409).json({ error: 'Duplicate entry.' })
  }

  if (err.code === '23503') {
    return res.status(400).json({ error: 'Foreign key constraint violation.' })
  }

  // Generic
  const status = err.status || err.statusCode || 500
  return res.status(status).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error.' : err.message,
  })
}

/**
 * 404 handler — routes not matched.
 */
export function notFoundHandler(req, res) {
  return res.status(404).json({
    error: `Route not found: ${req.method} ${req.path}`,
  })
}
