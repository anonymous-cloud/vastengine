import { Router } from 'express'
import { upload } from '../utils/multerConfig.js'
import {
  uploadFile,
  getFiles,
  getFile,
  deleteFile,
  getStats,
  serveFile,
} from '../controllers/fileController.js'

const router = Router()

// Stats (before /:id to avoid param capture)
router.get('/stats', getStats)

// Serve stored files
router.get('/serve/:filename', serveFile)

// File CRUD
router.post('/upload', upload.single('file'), uploadFile)
router.get('/', getFiles)
router.get('/:id', getFile)
router.delete('/:id', deleteFile)

export default router
