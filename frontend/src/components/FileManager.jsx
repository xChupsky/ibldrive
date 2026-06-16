import { useState } from 'react'
import { Grid, List, Search, FileText, Image, Video, Download, Trash2, Share2, MoreVertical, FolderOpen, Sparkles, Lock, Database } from 'lucide-react'

const FileManager = ({ files, onDelete, onDownload, onShare }) => {
  const [viewMode, setViewMode] = useState('grid')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [isLoaded, setIsLoaded] = useState(false)

  useState(() => {
    setTimeout(() => setIsLoaded(true), 100)
  }, [])

  const filteredFiles = files
    .filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'size') return parseFloat(b.size) - parseFloat(a.size)
      return new Date(b.date) - new Date(a.date)
    })

  const getFileIcon = (type) => {
    switch (type) {
      case 'pdf': return <FileText size={24} />
      case 'doc': return <FileText size={24} />
      case 'img': return <Image size={24} />
      case 'video': return <Video size={24} />
      default: return <FileText size={24} />
    }
  }

  return (
    <div className={`animate-fade-in ${isLoaded ? '' : 'opacity-0'}`}>
      {/* Animated Background */}
      <div className="particles-container">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${20 + i * 20}%`,
              animationDelay: `${i * 4}s`,
              animationDuration: `${18 + i * 2}s`
            }}
          />
        ))}
      </div>

      {/* Header Section */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 'var(--space-xl)',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s ease'
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.6rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: '4px',
            letterSpacing: '-0.02em'
          }}>
            <Sparkles size={20} style={{ color: 'var(--accent-400)', marginRight: '10px', verticalAlign: 'middle' }} />
            File Manager
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {files.length} files stored securely
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '24px',
        padding: '18px',
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--bg-border)',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s ease 0.1s'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            className="search-box"
            style={{
              width: '260px',
              transition: 'all 0.3s ease'
            }}
          >
            <Search size={18} style={{ color: 'var(--text-tertiary)' }} />
            <input
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                width: '100%',
                fontFamily: 'var(--font-sans)'
              }}
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--bg-border)',
              borderRadius: 'var(--radius-md)',
              padding: '10px 16px',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontFamily: 'var(--font-sans)',
              transition: 'all 0.3s ease'
            }}
          >
            <option value="date"> Sort by Date</option>
            <option value="name">Sort by Name</option>
            <option value="size">Sort by Size</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => setViewMode('grid')}
            style={{
              width: '42px',
              height: '42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: viewMode === 'grid' ? 'var(--gradient-primary)' : 'var(--bg-tertiary)',
              border: viewMode === 'grid' ? 'none' : '1px solid var(--bg-border)',
              borderRadius: 'var(--radius-md)',
              color: viewMode === 'grid' ? 'white' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <Grid size={18} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            style={{
              width: '42px',
              height: '42px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: viewMode === 'list' ? 'var(--gradient-primary)' : 'var(--bg-tertiary)',
              border: viewMode === 'list' ? 'none' : '1px solid var(--bg-border)',
              borderRadius: 'var(--radius-md)',
              color: viewMode === 'list' ? 'white' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Files Display */}
      {filteredFiles.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">
              <FolderOpen size={40} />
            </div>
            <div className="empty-state-title">No files found</div>
            <div className="empty-state-subtitle">
              {searchTerm ? 'Try a different search term' : 'Upload your first file to get started'}
            </div>
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="file-grid">
          {filteredFiles.map((file, idx) => (
            <div
              key={file.id}
              className="file-card"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + idx * 0.05}s`
              }}
            >
              <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
                <button
                  style={{
                    background: 'var(--bg-tertiary)',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    padding: '6px',
                    color: 'var(--text-tertiary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)'
                    e.currentTarget.style.background = 'var(--bg-hover)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-tertiary)'
                    e.currentTarget.style.background = 'var(--bg-tertiary)'
                  }}
                >
                  <MoreVertical size={16} />
                </button>
              </div>
              <div className="file-card-header">
                <div className={`file-icon ${file.type || 'default'}`} style={{ transform: 'scale(1)' }}>
                  {getFileIcon(file.type)}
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
                <button
                  className="file-action-btn"
                  onClick={() => onDownload(file)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--gradient-primary)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.borderColor = 'transparent'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg-tertiary)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.borderColor = 'var(--bg-border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <Download size={14} />
                  Download
                </button>
                <button
                  className="file-action-btn"
                  onClick={() => onShare(file)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--gradient-secondary)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.borderColor = 'transparent'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg-tertiary)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.borderColor = 'var(--bg-border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <Share2 size={14} />
                  Share
                </button>
                <button
                  className="file-action-btn danger"
                  onClick={() => onDelete(file.id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--status-error)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.borderColor = 'transparent'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg-tertiary)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.borderColor = 'var(--bg-border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card" style={{ padding: 0 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--bg-border)', background: 'var(--bg-tertiary)' }}>
                <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>File</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Size</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                <th style={{ padding: '14px 16px', textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file, idx) => (
                <tr
                  key={file.id}
                  style={{
                    borderBottom: '1px solid var(--bg-border)',
                    transition: 'background 0.2s ease',
                    animation: `fadeInUp 0.3s ease ${idx * 0.05}s both`
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-tertiary)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div className={`file-icon ${file.type || 'default'}`} style={{ width: '40px', height: '40px' }}>
                        {getFileIcon(file.type)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{file.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{file.size}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{file.date}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className="badge encrypted">Encrypted</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px' }}>
                      <button
                        className="file-action-btn"
                        style={{ padding: '8px' }}
                        onClick={() => onDownload(file)}
                      >
                        <Download size={16} />
                      </button>
                      <button
                        className="file-action-btn"
                        style={{ padding: '8px' }}
                        onClick={() => onShare(file)}
                      >
                        <Share2 size={16} />
                      </button>
                      <button
                        className="file-action-btn danger"
                        style={{ padding: '8px' }}
                        onClick={() => onDelete(file.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <style>{`
        .opacity-0 { opacity: 0; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default FileManager
