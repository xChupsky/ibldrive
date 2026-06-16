import { useState } from 'react'
import { Home, FolderOpen, Upload, Shield, Globe, Settings, HelpCircle, Database, Users, BarChart3, LogOut, ChevronDown, HardDrive, Zap, Sparkles } from 'lucide-react'

const formatBytes = (bytes) => {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

const Sidebar = ({ activePage, onNavigate, user, onLogout }) => {
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [hoveredItem, setHoveredItem] = useState(null)

  const getNavItems = () => {
    const mainItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
      { id: 'files', label: 'My Files', icon: FolderOpen },
      { id: 'upload', label: 'Upload', icon: Upload },
      { id: 'storage', label: 'Storage', icon: HardDrive }
    ]
    const securityItems = [
      { id: 'security', label: 'Security Center', icon: Shield },
      { id: 'blockchain', label: 'Blockchain', icon: Globe }
    ]
    if (user?.role === 'admin') {
      securityItems.unshift({ id: 'admin', label: 'Admin Panel', icon: BarChart3 })
      securityItems.push({ id: 'users', label: 'User Management', icon: Users })
    }
    const systemItems = [
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'help', label: 'Help', icon: HelpCircle }
    ]
    return [
      { section: 'Main', items: mainItems },
      { section: user?.role === 'admin' ? 'Management' : 'Features', items: securityItems },
      { section: 'System', items: systemItems }
    ]
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <img src="/logo.png" alt="IBLDrive" style={{width:'48px',height:'48px',borderRadius:'var(--radius-md)',objectFit:'contain'}} />
          <div style={{marginLeft:'12px'}}>
            <div style={{fontWeight:700,fontSize:'1.1rem',background:'linear-gradient(135deg,#6366F1,#00B4D8)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>IBLDrive</div>
            <div style={{fontSize:'0.7rem',color:'var(--text-tertiary)'}}>Cloud Storage</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {getNavItems().map((section, idx) => (
          <div key={idx} className="nav-section">
            <div className="nav-section-title">{section.section}</div>
            {section.items.map(item => {
              const Icon = item.icon
              const isActive = activePage === item.id
              const isHovered = hoveredItem === item.id
              return (
                <div
                  key={item.id}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{
                    transform: isHovered && !isActive ? 'translateX(4px)' : 'translateX(0)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%) scaleY(0)',
                    width: '3px',
                    height: '70%',
                    background: isActive
                      ? 'var(--gradient-primary)'
                      : isHovered
                        ? 'var(--accent-400)'
                        : 'transparent',
                    borderRadius: '0 4px 4px 0',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                  <Icon
                    className="nav-icon"
                    size={20}
                    style={{
                      color: isActive
                        ? 'var(--accent-300)'
                        : isHovered
                          ? 'var(--text-primary)'
                          : 'var(--text-secondary)',
                      transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                      transition: 'all 0.3s ease'
                    }}
                  />
                  <span className="nav-label" style={{
                    color: isActive
                      ? 'var(--accent-300)'
                      : isHovered
                        ? 'var(--text-primary)'
                        : 'var(--text-secondary)'
                  }}>{item.label}</span>
                  {item.id === 'storage' && (
                    <Zap
                      size={12}
                      style={{
                        marginLeft: 'auto',
                        color: 'var(--status-warning)',
                        animation: 'pulse 2s ease-in-out infinite'
                      }}
                    />
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        {/* User Profile Card */}
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          padding: '14px',
          marginBottom: '12px',
          border: '1px solid var(--bg-border)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'var(--gradient-primary)'
          }} />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer'
            }}
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              color: 'white',
              fontSize: '1.1rem',
              boxShadow: 'var(--shadow-md)'
            }}>
              {user?.username?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontWeight: 600,
                fontSize: '0.9rem',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                color: 'var(--text-primary)'
              }}>{user?.username}</div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.7rem',
                color: 'var(--accent-300)',
                marginTop: '2px'
              }}>
                <span style={{
                  padding: '2px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(123, 97, 255, 0.15)',
                  textTransform: 'capitalize',
                  fontWeight: 600
                }}>{user?.role || 'User'}</span>
              </div>
            </div>
            <ChevronDown
              size={16}
              style={{
                color: 'var(--text-tertiary)',
                transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0)',
                transition: 'transform 0.3s ease'
              }}
            />
          </div>

          {showUserMenu && (
            <div style={{
              marginTop: '14px',
              paddingTop: '14px',
              borderTop: '1px solid var(--bg-border)',
              animation: 'slideDown 0.3s ease'
            }}>
              <div style={{
                fontSize: '0.75rem',
                color: 'var(--text-tertiary)',
                marginBottom: '10px',
                fontFamily: 'var(--font-mono)'
              }}>{user?.email}</div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.75rem',
                color: 'var(--text-tertiary)',
                marginBottom: '6px'
              }}>
                <span>Storage</span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {formatBytes(user?.storageUsed || 0)} / {user?.maxStorage > 0 ? formatBytes(user?.maxStorage) : 'No Plan'}
                </span>
              </div>
              {user?.maxStorage > 0 && (
                <div style={{
                  width: '100%',
                  height: '6px',
                  background: 'var(--bg-border)',
                  borderRadius: '3px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: Math.min(100, ((user?.storageUsed || 0) / user?.maxStorage * 100)) + '%',
                    height: '100%',
                    background: 'var(--gradient-primary)',
                    borderRadius: '3px',
                    transition: 'width 0.5s ease'
                  }} />
                </div>
              )}
              <button
                onClick={onLogout}
                style={{
                  width: '100%',
                  marginTop: '14px',
                  padding: '12px',
                  background: 'var(--status-error-bg)',
                  border: '1px solid rgba(232, 85, 85, 0.2)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--status-error)',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontWeight: 500,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--status-error)'
                  e.currentTarget.style.color = 'white'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--status-error-bg)'
                  e.currentTarget.style.color = 'var(--status-error)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          )}
        </div>

        {/* Network Status */}
        <div style={{
          padding: '12px',
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          border: '1px solid var(--bg-border)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            background: 'var(--gradient-secondary)'
          }} />
          <Database size={16} style={{ color: 'var(--status-success)' }} />
          <span style={{
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            fontWeight: 500
          }}>Network: Synced</span>
          <div style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--status-success)',
            marginLeft: 'auto',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              inset: '-3px',
              borderRadius: '50%',
              background: 'var(--status-success)',
              opacity: 0.4,
              animation: 'pulse-ring 2s ease-out infinite'
            }} />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.4; }
          100% { transform: scale(2); opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </aside>
  )
}

export default Sidebar
