import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import {
  Upload,
  File,
  Trash2,
  CheckCircle,
  AlertCircle,
  X,
  Download,
  FileText,
  Image,
  Video,
  Archive,
} from 'lucide-react'
import { useFiles } from '@/hooks/useFiles'
import { formatDistanceToNow } from 'date-fns'

const formatBytes = (bytes) => {
  if (!bytes) return '0 B'
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(1024))
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
}

const getFileIcon = (mime) => {
  if (mime?.startsWith('image/')) return Image
  if (mime?.startsWith('video/')) return Video
  if (mime?.includes('pdf') || mime?.includes('text')) return FileText
  if (mime?.includes('zip') || mime?.includes('tar')) return Archive
  return File
}

const getFileColor = (mime) => {
  if (mime?.startsWith('image/')) return '#00D4FF'
  if (mime?.startsWith('video/')) return '#FF4560'
  if (mime?.includes('pdf')) return '#FFB800'
  if (mime?.includes('text') || mime?.includes('csv')) return '#00FF88'
  return '#6B8A9A'
}

export default function UploadPage() {
  const { files, loading, error, handleDelete, handleUpload } = useFiles()
  const [uploads, setUploads] = useState([]) // in-progress uploads
  const [notification, setNotification] = useState(null)

  const notify = (msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const onDrop = useCallback(
    async (accepted) => {
      for (const file of accepted) {
        const id = Date.now() + Math.random()
        setUploads((prev) => [...prev, { id, name: file.name, progress: 0, status: 'uploading' }])

        try {
          await handleUpload(file, (pct) => {
            setUploads((prev) => prev.map((u) => (u.id === id ? { ...u, progress: pct } : u)))
          })
          setUploads((prev) => prev.map((u) => (u.id === id ? { ...u, status: 'done', progress: 100 } : u)))
          setTimeout(() => setUploads((prev) => prev.filter((u) => u.id !== id)), 2000)
          notify(`${file.name} uploaded successfully`)
        } catch (err) {
          setUploads((prev) => prev.map((u) => (u.id === id ? { ...u, status: 'error' } : u)))
          notify(err.message || 'Upload failed', 'error')
        }
      }
    },
    [handleUpload]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxSize: 100 * 1024 * 1024, // 100MB
  })

  const onDelete = async (id, name) => {
    await handleDelete(id)
    notify(`${name} deleted`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto px-6 py-16"
    >
      {/* Header */}
      <div className="mb-10">
        <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-3">
          File Manager
        </span>
        <h1 className="font-display text-4xl font-800 text-ve-text mt-3">
          Upload & Manage Files
        </h1>
        <p className="text-ve-muted_text mt-2">
          Drag and drop files or click to browse. Max 100MB per file.
        </p>
      </div>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mb-6 flex items-center gap-3 p-4 rounded-xl border ${
              notification.type === 'error'
                ? 'border-ve-red/30 bg-ve-red/5 text-ve-red'
                : 'border-ve-green/30 bg-ve-green/5 text-ve-green'
            }`}
          >
            {notification.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle size={16} />}
            <span className="text-sm">{notification.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`relative border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300 mb-8 ${
          isDragActive
            ? 'border-ve-accent bg-ve-accent/5 shadow-[0_0_40px_#00D4FF15]'
            : 'border-ve-border hover:border-ve-accent/50 hover:bg-ve-surface'
        }`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isDragActive ? 'bg-ve-accent text-ve-bg' : 'bg-ve-muted text-ve-muted_text'
            }`}
          >
            <Upload size={28} />
          </div>
          <div>
            <p className="font-display font-700 text-ve-text text-lg">
              {isDragActive ? 'Drop to upload' : 'Drag files here'}
            </p>
            <p className="text-ve-muted_text text-sm mt-1">
              or <span className="text-ve-accent">browse files</span> — any format, up to 100MB
            </p>
          </div>
        </div>
      </div>

      {/* In-progress uploads */}
      <AnimatePresence>
        {uploads.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 space-y-3"
          >
            {uploads.map((u) => (
              <div key={u.id} className="ve-card py-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-ve-text font-500 truncate max-w-xs">{u.name}</span>
                  <span className="text-xs font-mono text-ve-muted_text">
                    {u.status === 'done' ? '✓' : u.status === 'error' ? '✗' : `${u.progress}%`}
                  </span>
                </div>
                <div className="w-full bg-ve-muted rounded-full h-1">
                  <div
                    className={`h-1 rounded-full transition-all duration-300 ${
                      u.status === 'error' ? 'bg-ve-red' : 'bg-ve-accent'
                    }`}
                    style={{ width: `${u.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* File list */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-700 text-ve-text">
            Uploaded Files{' '}
            <span className="text-ve-muted_text font-400 text-sm ml-1">({files.length})</span>
          </h2>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="ve-card h-20 animate-pulse bg-ve-surface" />
            ))}
          </div>
        ) : files.length === 0 ? (
          <div className="text-center py-16 text-ve-muted_text">
            <File size={40} className="mx-auto mb-3 opacity-30" />
            <p>No files yet. Upload something to get started.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {files.map((file) => {
                const Icon = getFileIcon(file.mime_type)
                const color = getFileColor(file.mime_type)
                return (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="ve-card flex items-center gap-4 group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${color}15`, border: `1px solid ${color}25` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-500 text-ve-text truncate">{file.original_name}</p>
                      <p className="text-xs text-ve-muted_text mt-0.5">
                        {formatBytes(file.size)} ·{' '}
                        {formatDistanceToNow(new Date(file.created_at), { addSuffix: true })}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={() => onDelete(file.id, file.original_name)}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-ve-muted_text hover:text-ve-red hover:bg-ve-red/10 transition-all duration-200"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  )
}
