import { useState } from 'react'
import { Search, Bell, User, Sparkles } from 'lucide-react'

const Header = ({ activePage }) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false)

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard': return 'Dashboard'
      case 'files': return 'My Files'
      case 'upload': return 'Upload Files'
      case 'security': return 'Security Center'
      case 'blockchain': return 'Blockchain Explorer'
      case 'settings': return 'Settings'
      case 'help': return 'Help & Support'
      default: return 'IBLDrive'
    }
  }

  return (
    <header className="header">
      <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <h1 className="page-title">{getPageTitle()}</h1>
        <Sparkles size={16} style={{ color: 'var(--accent-400)', animation: 'sparkle 2s ease-in-out infinite' }} />
      </div>
      <div className="header-right">
        <div
          className="search-box"
          style={{
            width: isSearchFocused ? '320px' : '280px',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          <Search
            size={18}
            style={{
              color: isSearchFocused ? 'var(--accent-400)' : 'var(--text-tertiary)',
              transition: 'color 0.3s ease'
            }}
          />
          <input
            type="text"
            placeholder="Search files, transactions..."
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </div>

        <button
          className="header-btn"
          style={{
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Bell size={20} />
          <span style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '8px',
            height: '8px',
            background: 'var(--accent-400)',
            borderRadius: '50%',
            animation: 'pulse 2s ease-in-out infinite'
          }} />
        </button>

        <button
          className="header-btn"
          style={{
            background: 'var(--gradient-primary)',
            borderColor: 'transparent',
            color: 'white'
          }}
        >
          <User size={20} />
        </button>
      </div>

      <style>{`
        @keyframes sparkle {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
        }
      `}</style>
    </header>
  )
}

export default Header
