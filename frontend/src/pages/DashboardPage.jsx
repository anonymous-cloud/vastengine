import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import { HardDrive, Upload, Files, TrendingUp, ArrowUpRight } from 'lucide-react'
import { useFiles } from '@/hooks/useFiles'
import { formatDistanceToNow } from 'date-fns'

const uploadActivity = [
  { day: 'Mon', uploads: 4, size: 12 },
  { day: 'Tue', uploads: 7, size: 34 },
  { day: 'Wed', uploads: 2, size: 8 },
  { day: 'Thu', uploads: 11, size: 56 },
  { day: 'Fri', uploads: 8, size: 28 },
  { day: 'Sat', uploads: 3, size: 14 },
  { day: 'Sun', uploads: 6, size: 22 },
]

const fileTypes = [
  { type: 'Documents', count: 12, color: '#FFB800' },
  { type: 'Images', count: 8, color: '#00D4FF' },
  { type: 'Videos', count: 3, color: '#FF4560' },
  { type: 'Data', count: 7, color: '#00FF88' },
  { type: 'Other', count: 5, color: '#6B8A9A' },
]

const formatBytes = (bytes) => {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-ve-surface border border-ve-border rounded-lg px-4 py-2 text-xs">
      <p className="text-ve-muted_text mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <span className="font-mono">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const { files, loading } = useFiles()

  const totalStorage = files.reduce((acc, f) => acc + (f.size || 0), 0)
  const recentFiles = files.slice(0, 5)

  const stats = [
    {
      label: 'Total Files',
      value: loading ? '—' : files.length,
      icon: Files,
      color: '#00D4FF',
      change: '+3 this week',
    },
    {
      label: 'Storage Used',
      value: loading ? '—' : formatBytes(totalStorage),
      icon: HardDrive,
      color: '#00FF88',
      change: '+14 MB today',
    },
    {
      label: "Today's Uploads",
      value: '6',
      icon: Upload,
      color: '#FFB800',
      change: '+2 vs yesterday',
    },
    {
      label: 'Upload Velocity',
      value: '240 MB/s',
      icon: TrendingUp,
      color: '#FF4560',
      change: 'Peak throughput',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-6 py-16"
    >
      {/* Header */}
      <div className="mb-10">
        <span className="ve-badge border-ve-accent/30 text-ve-accent bg-ve-accent/5 mb-3">
          Dashboard
        </span>
        <h1 className="font-display text-4xl font-800 text-ve-text mt-3">
          Platform Overview
        </h1>
        <p className="text-ve-muted_text mt-2">
          Monitor uploads, storage, and activity in real time.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="ve-card group"
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15`, border: `1px solid ${stat.color}25` }}
                >
                  <Icon size={16} style={{ color: stat.color }} />
                </div>
                <ArrowUpRight size={14} className="text-ve-border group-hover:text-ve-accent transition-colors" />
              </div>
              <div className="font-display font-800 text-2xl text-ve-text">{stat.value}</div>
              <div className="text-xs text-ve-muted_text mt-1">{stat.label}</div>
              <div className="text-xs text-ve-green mt-2">{stat.change}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* Upload Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="ve-card lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display font-700 text-ve-text">Upload Activity</h3>
              <p className="text-xs text-ve-muted_text mt-0.5">Files uploaded — last 7 days</p>
            </div>
            <span className="ve-badge border-ve-green/30 text-ve-green bg-ve-green/5 text-xs">Live</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={uploadActivity}>
              <defs>
                <linearGradient id="uploadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: '#6B8A9A' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="uploads"
                stroke="#00D4FF"
                strokeWidth={2}
                fill="url(#uploadGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* File Type Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="ve-card"
        >
          <h3 className="font-display font-700 text-ve-text mb-1">File Types</h3>
          <p className="text-xs text-ve-muted_text mb-6">Distribution by category</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={fileTypes} barSize={14}>
              <XAxis
                dataKey="type"
                tick={{ fontSize: 10, fill: '#6B8A9A' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {fileTypes.map((entry) => (
                  <rect key={entry.type} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {fileTypes.map((ft) => (
              <div key={ft.type} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ft.color }} />
                  <span className="text-ve-muted_text">{ft.type}</span>
                </div>
                <span className="font-mono text-ve-text">{ft.count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Uploads */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="ve-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-display font-700 text-ve-text">Recent Uploads</h3>
          <a href="/upload" className="text-xs text-ve-accent hover:underline">
            View all →
          </a>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-12 bg-ve-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : recentFiles.length === 0 ? (
          <p className="text-ve-muted_text text-sm text-center py-8">No files uploaded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ve-border">
                  <th className="text-left text-xs text-ve-muted_text font-500 pb-3">File</th>
                  <th className="text-left text-xs text-ve-muted_text font-500 pb-3">Type</th>
                  <th className="text-left text-xs text-ve-muted_text font-500 pb-3">Size</th>
                  <th className="text-left text-xs text-ve-muted_text font-500 pb-3">Uploaded</th>
                </tr>
              </thead>
              <tbody>
                {recentFiles.map((f, i) => (
                  <tr key={f.id} className={`border-b border-ve-border/50 last:border-0`}>
                    <td className="py-3 text-ve-text font-500 truncate max-w-48">{f.original_name}</td>
                    <td className="py-3">
                      <span className="ve-badge border-ve-border text-ve-muted_text text-[10px]">
                        {f.mime_type?.split('/')[1]?.toUpperCase() || 'FILE'}
                      </span>
                    </td>
                    <td className="py-3 font-mono text-ve-muted_text text-xs">
                      {formatBytes(f.size)}
                    </td>
                    <td className="py-3 text-ve-muted_text text-xs">
                      {formatDistanceToNow(new Date(f.created_at), { addSuffix: true })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
