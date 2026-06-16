import { useState, useEffect, useRef } from 'react'
import {
  HardDrive,
  Shield,
  FileCheck,
  Globe,
  Upload,
  FileText,
  Image,
  Video,
  Download,
  Trash2,
  ArrowUp,
  Zap,
  ChevronRight,
  Sparkles,
  Lock,
  Database
} from 'lucide-react'
import Modal from './Modal'
import StorageUpgrade from './StorageUpgrade'

const Dashboard = ({ files, onUpload, user }) => {
  const [dragover, setDragover] = useState(false)
  const [showUpgrade, setShowUpgrade] = useState(false)
  const [storageInfo, setStorageInfo] = useState({
    used: user?.storageUsed || 0,
    max: user?.maxStorage || 2 * 1024 * 1024 * 1024
  })
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const uploadRef = useRef(null)

  useEffect(() => {
    if (user) {
      setStorageInfo({
        used: user.storageUsed || 0,
        max: user.maxStorage || 2 * 1024 * 1024 * 1024
      })
    }
    setTimeout(() => setIsLoaded(true), 100)
  }, [user])

  const handleMouseMove = (e) => {
    if (uploadRef.current) {
      const rect = uploadRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      setMousePosition({ x, y })
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragover(true)
  }

  const handleDragLeave = () => {
    setDragover(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragover(false)
    const file = e.dataTransfer.files[0]
    if (file) onUpload(file)
  }

  const formatSize = (bytes) => {
    if (bytes >= 1024 * 1024 * 1024) return (bytes / (1024 * 1024 * 1024)).toFixed(1) + ' GB'
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    return (bytes / 1024).toFixed(1) + ' KB'
  }

  const storagePercent = Math.round((storageInfo.used / storageInfo.max) * 100)

  return (
    <div className={`animate-fade-in ${isLoaded ? '' : 'opacity-0'}`}>
      {/* Animated Background Particles */}
      <div className="particles-container">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${15 + i * 15}%`,
              animationDelay: `${i * 3}s`,
              animationDuration: `${15 + i * 2}s`
            }}
          />
        ))}
      </div>

      {/* Welcome Section */}
      <div style={{
        marginBottom: 'var(--space-xl)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.85rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '4px',
            letterSpacing: '-0.02em'
          }}>
            Welcome back, {user?.username || 'User'}!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Your files are secured and ready to access
          </p>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 18px',
          background: 'var(--status-success-bg)',
          borderRadius: 'var(--radius-full)',
          border: '1px solid rgba(92, 184, 92, 0.2)',
          animation: 'glow 3s ease-in-out infinite'
        }}>
          <div style={{
            width: '10px',
            height: '10px',
            background: 'var(--status-success)',
            borderRadius: '50%',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              inset: '-4px',
              borderRadius: '50%',
              background: 'var(--status-success)',
              opacity: 0.4,
              animation: 'pulse-ring 2s ease-out infinite'
            }} />
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--status-success-light)', fontWeight: 500 }}>
            System Secure
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {[
          { icon: HardDrive, label: 'Total Files', value: files.length, trend: `+${Math.min(3, files.length)} this week`, color: 'coral', delay: 0 },
          { icon: Shield, label: 'Encrypted', value: files.filter(f => f.encrypted).length, trend: '100% secure', color: 'teal', delay: 1 },
          { icon: FileCheck, label: 'Verified', value: files.filter(f => f.verified).length, trend: 'All verified', color: 'green', delay: 2 },
          { icon: Globe, label: 'Shards', value: 8, trend: 'Distributed', color: 'gold', delay: 3 }
        ].map((stat, idx) => (
          <div
            key={idx}
            className={`stat-card animate-fade-in-up ${stat.color === 'teal' ? 'violet' : stat.color === 'green' ? 'green' : stat.color === 'gold' ? 'gold' : ''}`}
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${stat.delay * 0.1}s`
            }}
          >
            <div className={`stat-icon ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-trend up">
              <span>{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 380px',
        gap: '24px',
        marginBottom: '24px'
      }}>
        {/* Upload Zone with Interactive Effect */}
        <div
          ref={uploadRef}
          className={`upload-zone ${dragover ? 'dragover' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('fileInput').click()}
          onMouseMove={handleMouseMove}
          style={{
            background: dragover ? 'rgba(123, 97, 255, 0.05)' : 'var(--bg-card)',
            borderColor: dragover ? 'var(--accent-400)' : 'var(--bg-border)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Interactive Glow Effect */}
          <div
            style={{
              position: 'absolute',
              left: mousePosition.x - 100,
              top: mousePosition.y - 100,
              width: 200,
              height: 200,
              background: 'radial-gradient(circle, rgba(123, 97, 255, 0.15) 0%, transparent 70%)',
              borderRadius: '50%',
              pointerEvents: 'none',
              opacity: dragover ? 1 : 0,
              transition: 'opacity 0.3s ease',
              transform: 'translate(0, 0)'
            }}
          />

          <input
            type="file"
            id="fileInput"
            style={{ display: 'none' }}
            onChange={(e) => e.target.files[0] && onUpload(e.target.files[0])}
          />
          <div className="upload-zone-icon animate-float">
            <Upload size={40} />
          </div>
          <div className="upload-zone-title">Drop files here to upload</div>
          <div className="upload-zone-subtitle">
            Your files will be encrypted with AES-256 and distributed across the network
          </div>
          <div className="upload-zone-formats">
            {['PDF', 'DOC', 'IMG', 'VIDEO', 'ZIP'].map((format, i) => (
              <span key={i} className="format-badge" style={{
                transition: 'all 0.3s ease',
                transitionDelay: `${i * 0.05}s`
              }}>{format}</span>
            ))}
          </div>

          {/* Decorative Elements */}
          <Sparkles
            size={20}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              color: 'var(--accent-400)',
              opacity: 0.5,
              animation: 'float 4s ease-in-out infinite'
            }}
          />
        </div>

        {/* Storage Card */}
        <div className="card" style={{
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateX(0)' : 'translateX(30px)',
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
        }}>
          <div className="card-header">
            <div className="card-title">
              <HardDrive size={18} />
              Storage
            </div>
            {storagePercent >= 70 && (
              <button
                className="btn btn-primary"
                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                onClick={() => setShowUpgrade(true)}
              >
                <ArrowUp size={14} />
                Upgrade
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            {/* Animated Storage Ring */}
            <div className="storage-ring" style={{ margin: '0 auto' }}>
              <svg width="140" height="140" viewBox="0 0 140 140">
                <defs>
                  <linearGradient id="storageGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7B61FF" />
                    <stop offset="50%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#00B4D8" />
                  </linearGradient>
                </defs>
                <circle
                  className="storage-ring-bg"
                  cx="70"
                  cy="70"
                  r="58"
                />
                <circle
                  className="storage-ring-progress"
                  cx="70"
                  cy="70"
                  r="58"
                  strokeDasharray="364"
                  strokeDashoffset={364 - (364 * storagePercent / 100)}
                />
              </svg>
              <div className="storage-ring-center" style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.85rem',
                  fontWeight: 700,
                  background: 'var(--gradient-primary)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  {storagePercent}%
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Used
                </div>
              </div>
            </div>

            {/* Storage Details */}
            <div style={{ flex: 1 }}>
              {[
                { label: 'Total', value: formatSize(storageInfo.max) },
                { label: 'Used', value: formatSize(storageInfo.used) },
                { label: 'Free', value: formatSize(storageInfo.max - storageInfo.used), highlight: storagePercent >= 80 }
              ].map((item, idx) => (
                <div key={idx} className="storage-detail-item">
                  <span className="storage-detail-label">{item.label}</span>
                  <span className="storage-detail-value" style={{
                    color: item.highlight ? 'var(--status-warning)' : 'var(--text-primary)'
                  }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upgrade Banner */}
          {storagePercent >= 70 && (
            <div
              style={{
                marginTop: '16px',
                padding: '14px',
                background: 'var(--status-warning-bg)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid rgba(232, 168, 56, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                animation: 'glow 2s ease-in-out infinite'
              }}
              onClick={() => setShowUpgrade(true)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-md)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Zap size={20} style={{ color: 'var(--status-warning)' }} />
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Storage Running Low
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Upgrade for more space
                  </div>
                </div>
              </div>
              <ChevronRight size={18} style={{ color: 'var(--text-tertiary)' }} />
            </div>
          )}
        </div>
      </div>

      {/* Recent Files Section */}
      <div className="card" style={{
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.3s'
      }}>
        <div className="card-header">
          <div className="card-title">
            <FileText size={18} />
            Recent Files
          </div>
          <button
            className="btn btn-ghost"
            onClick={() => window.location.hash = '#files'}
            style={{ fontSize: '0.85rem' }}
          >
            View All
            <ChevronRight size={16} />
          </button>
        </div>

        {files.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FileText size={32} />
            </div>
            <div className="empty-state-title">No files yet</div>
            <div className="empty-state-subtitle">
              Drop files above or click to upload your first secure file
            </div>
          </div>
        ) : (
          <div className="file-grid">
            {files.slice(0, 6).map((file, idx) => (
              <div
                key={file.id}
                className="file-card animate-scale-in"
                style={{
                  opacity: isLoaded ? 1 : 0,
                  animationDelay: `${0.3 + idx * 0.1}s`
                }}
              >
                <div className="file-card-header">
                  <div className={`file-icon ${file.type || 'default'}`}>
                    {file.type === 'pdf' && <FileText size={24} />}
                    {file.type === 'doc' && <FileText size={24} />}
                    {file.type === 'img' && <Image size={24} />}
                    {file.type === 'video' && <Video size={24} />}
                    {!file.type && <FileText size={24} />}
                  </div>
                  <div className="file-info">
                    <div className="file-name">{file.name}</div>
                    <div className="file-meta">
                      <span>{file.size}</span>
                      <span>•</span>
                      <span>{file.date}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '8px', marginBottom: '4px' }}>
                  <span className="badge encrypted">
                    <Lock size={10} style={{ marginRight: '4px' }} />
                    Encrypted
                  </span>
                  <span className="badge sharded">
                    <Database size={10} style={{ marginRight: '4px' }} />
                    {file.shards || 8} Shards
                  </span>
                </div>
                <div className="file-actions">
                  <button className="file-action-btn">
                    <Download size={14} />
                    Download
                  </button>
                  <button className="file-action-btn danger">
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Storage Upgrade Modal */}
      <Modal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        title="Upgrade Storage"
        size="md"
      >
        <StorageUpgrade onClose={() => setShowUpgrade(false)} />
      </Modal>

      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(92, 184, 92, 0.2); }
          50% { box-shadow: 0 0 30px rgba(92, 184, 92, 0.4); }
        }
        .opacity-0 {
          opacity: 0;
        }
      `}</style>
    </div>
  )
}

export default Dashboard
