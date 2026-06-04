import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const uploadDir = path.resolve(__dirname, '../../', process.env.UPLOAD_DIR || 'uploads')

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `${uuidv4()}${ext}`)
  },
})

const fileFilter = (_req, file, cb) => {
  // Block executable files for security
  const blocked = ['.exe', '.bat', '.cmd', '.sh', '.ps1']
  const ext = path.extname(file.originalname).toLowerCase()
  if (blocked.includes(ext)) {
    return cb(new Error('Executable files are not allowed'), false)
  }
  cb(null, true)
}

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: (parseInt(process.env.MAX_FILE_SIZE_MB) || 100) * 1024 * 1024,
  },
})
