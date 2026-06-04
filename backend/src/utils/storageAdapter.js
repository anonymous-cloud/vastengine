import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * StorageAdapter — abstracted storage interface.
 *
 * V1: Local filesystem storage.
 * V2: Swap to S3StorageAdapter with identical method signatures.
 *
 * All adapters must implement:
 *   save(file) → { storedName, path, size }
 *   delete(storedName) → void
 *   getUrl(storedName) → string
 */

class LocalStorageAdapter {
  constructor() {
    this.uploadDir = path.resolve(
      __dirname,
      '../../',
      process.env.UPLOAD_DIR || 'uploads'
    )
  }

  async ensureDir() {
    await fs.mkdir(this.uploadDir, { recursive: true })
  }

  async save(file) {
    await this.ensureDir()
    // File is already saved by Multer to the temp path
    return {
      storedName: file.filename,
      path: file.path,
      size: file.size,
    }
  }

  async delete(storedName) {
    const filePath = path.join(this.uploadDir, storedName)
    try {
      await fs.unlink(filePath)
    } catch (err) {
      if (err.code !== 'ENOENT') throw err
    }
  }

  getUrl(storedName) {
    return `/api/files/serve/${storedName}`
  }
}

// Export singleton — swap class to S3StorageAdapter in V2
export const storage = new LocalStorageAdapter()
