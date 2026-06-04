import { useState, useEffect, useCallback } from 'react'
import { getFiles, deleteFile, uploadFile } from '@/lib/api'

export function useFiles() {
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchFiles = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await getFiles()
      setFiles(res.data.files || [])
    } catch (err) {
      setError('Failed to load files. Is the backend running?')
      // Fallback mock data for demo
      setFiles(mockFiles)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFiles()
  }, [fetchFiles])

  const handleDelete = async (id) => {
    try {
      await deleteFile(id)
      setFiles((prev) => prev.filter((f) => f.id !== id))
    } catch {
      setError('Failed to delete file.')
    }
  }

  const handleUpload = async (file, onProgress) => {
    try {
      const res = await uploadFile(file, onProgress)
      const newFile = res.data.file
      setFiles((prev) => [newFile, ...prev])
      return newFile
    } catch (err) {
      throw new Error(err?.response?.data?.message || 'Upload failed')
    }
  }

  return { files, loading, error, fetchFiles, handleDelete, handleUpload }
}

// Mock data used as fallback when backend is offline
const mockFiles = [
  { id: 1, original_name: 'architecture-overview.pdf', size: 2457600, mime_type: 'application/pdf', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: 2, original_name: 'design-system.fig', size: 15728640, mime_type: 'application/octet-stream', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: 3, original_name: 'user-research.csv', size: 45056, mime_type: 'text/csv', created_at: new Date(Date.now() - 172800000).toISOString() },
  { id: 4, original_name: 'product-demo.mp4', size: 94371840, mime_type: 'video/mp4', created_at: new Date(Date.now() - 259200000).toISOString() },
  { id: 5, original_name: 'api-schema.json', size: 12288, mime_type: 'application/json', created_at: new Date(Date.now() - 345600000).toISOString() },
]
