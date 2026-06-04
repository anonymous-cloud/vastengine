import { query } from '../db/pool.js'
import { storage } from '../utils/storageAdapter.js'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * POST /api/files/upload
 * Accepts multipart/form-data with a `file` field.
 */
export async function uploadFile(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'No file provided.' })
  }

  try {
    const { originalname, filename, path: filePath, size, mimetype } = req.file

    const result = await query(
      `INSERT INTO files (original_name, stored_name, mime_type, size, path, metadata)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        originalname,
        filename,
        mimetype,
        size,
        filePath,
        JSON.stringify({ uploadedVia: 'api-v1' }),
      ]
    )

    return res.status(201).json({
      message: 'File uploaded successfully.',
      file: result.rows[0],
    })
  } catch (err) {
    console.error('[uploadFile]', err)
    return res.status(500).json({ error: 'Failed to save file record.' })
  }
}

/**
 * GET /api/files
 * Returns paginated list of files.
 */
export async function getFiles(req, res) {
  const page = Math.max(1, parseInt(req.query.page) || 1)
  const limit = Math.min(100, parseInt(req.query.limit) || 20)
  const offset = (page - 1) * limit

  try {
    const [files, count] = await Promise.all([
      query(
        'SELECT * FROM files ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      ),
      query('SELECT COUNT(*) FROM files'),
    ])

    return res.json({
      files: files.rows,
      pagination: {
        total: parseInt(count.rows[0].count),
        page,
        limit,
        pages: Math.ceil(count.rows[0].count / limit),
      },
    })
  } catch (err) {
    console.error('[getFiles]', err)
    return res.status(500).json({ error: 'Failed to retrieve files.' })
  }
}

/**
 * GET /api/files/:id
 * Returns single file record.
 */
export async function getFile(req, res) {
  try {
    const result = await query('SELECT * FROM files WHERE id = $1', [req.params.id])
    if (!result.rows.length) {
      return res.status(404).json({ error: 'File not found.' })
    }
    return res.json({ file: result.rows[0] })
  } catch (err) {
    console.error('[getFile]', err)
    return res.status(500).json({ error: 'Failed to retrieve file.' })
  }
}

/**
 * DELETE /api/files/:id
 * Deletes file from storage and DB.
 */
export async function deleteFile(req, res) {
  try {
    const result = await query('SELECT * FROM files WHERE id = $1', [req.params.id])
    if (!result.rows.length) {
      return res.status(404).json({ error: 'File not found.' })
    }

    const file = result.rows[0]
    await storage.delete(file.stored_name)
    await query('DELETE FROM files WHERE id = $1', [req.params.id])

    return res.json({ message: 'File deleted.', id: req.params.id })
  } catch (err) {
    console.error('[deleteFile]', err)
    return res.status(500).json({ error: 'Failed to delete file.' })
  }
}

/**
 * GET /api/files/stats
 * Returns aggregate stats for dashboard.
 */
export async function getStats(req, res) {
  try {
    const result = await query(`
      SELECT
        COUNT(*)::int                    AS total_files,
        COALESCE(SUM(size), 0)::bigint   AS total_size,
        COALESCE(AVG(size), 0)::bigint   AS avg_size,
        COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '24 hours')::int AS uploads_today,
        COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '7 days')::int  AS uploads_week
      FROM files
    `)
    return res.json({ stats: result.rows[0] })
  } catch (err) {
    console.error('[getStats]', err)
    return res.status(500).json({ error: 'Failed to retrieve stats.' })
  }
}

/**
 * GET /api/files/serve/:filename
 * Serves a stored file from disk.
 */
export async function serveFile(req, res) {
  try {
    const uploadDir = path.resolve(
      __dirname,
      '../../',
      process.env.UPLOAD_DIR || 'uploads'
    )
    const filePath = path.join(uploadDir, req.params.filename)

    // Prevent path traversal
    if (!filePath.startsWith(uploadDir)) {
      return res.status(403).json({ error: 'Forbidden' })
    }

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on disk.' })
    }

    return res.sendFile(filePath)
  } catch (err) {
    console.error('[serveFile]', err)
    return res.status(500).json({ error: 'Failed to serve file.' })
  }
}
