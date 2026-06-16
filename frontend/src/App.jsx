import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import FileManager from './components/FileManager'
import UploadZone from './components/UploadZone'
import SecurityCenter from './components/SecurityCenter'
import BlockchainExplorer from './components/BlockchainExplorer'
import Login from './components/Login'
import UserManagement from './components/UserManagement'
import AdminDashboard from './components/AdminDashboard'
import StoragePage from './components/StoragePage'
import { formatFileSize, getFileType } from './services/mockData'

function App() {
  const [user, setUser] = useState(null)
  const [activePage, setActivePage] = useState('dashboard')
  const [files, setFiles] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in via API - if API fails or returns 401, show login
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
        if (data.user.mustSubscribe || data.user.maxStorage === 0) {
          setActivePage('storage')
        }
        loadFiles()
      } else {
        // API returned 401/404 - not logged in
        setUser(null)
        setFiles([])
      }
    } catch (error) {
      // API not available - show login page (no mock data fallback)
      setUser(null)
      setFiles([])
    } finally {
      setLoading(false)
    }
  }

  const loadFiles = async () => {
    try {
      const response = await fetch('/api/files')
      const data = await response.json()
      setFiles(data.files.map(f => ({...f, type: getFileType(f.name), date: new Date(f.timestamp).toISOString().split('T')[0]})))
    } catch (error) {
      setFiles([])
    }
  }

  const handleLogin = (userData) => {
    setUser(userData)
    if (userData.mustSubscribe || userData.maxStorage === 0) {
      setActivePage('storage')
      setFiles([])
    } else {
      loadFiles()
    }
  }

  const handleLogout = async () => {
    try { await fetch('/api/auth/logout', { method: 'POST' }) } catch (error) {}
    setUser(null)
    setFiles([])
  }

  const handleUpload = async (file) => {
    setIsUploading(true)
    setTimeout(() => {
      const newFile = {id: Date.now().toString(), name: file.name, size: formatFileSize(file.size), type: getFileType(file.name), date: new Date().toISOString().split('T')[0], encrypted: true, sharded: true, verified: true, shards: 8, hash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}
      setFiles(prev => [newFile, ...prev])
      setIsUploading(false)
    }, 2000)
  }

  const handleDelete = (fileId) => { setFiles(prev => prev.filter(f => f.id !== fileId)) }
  const handleDownload = async (file) => { alert('Download: ' + file.name) }
  const handleShare = async (file) => {
    const shareLink = 'https://ibldrive.io/share/' + file.id
    try { await navigator.clipboard.writeText(shareLink); alert('Share link copied!') } catch (error) { alert('Share link: ' + shareLink) }
  }

  if (loading) {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-primary)' }}><div className="loading-spinner" /></div>
  }

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  if (user.role === 'admin' && activePage === 'admin') {
    return (
      <div className="app-container">
        <Sidebar activePage={activePage} onNavigate={setActivePage} user={user} onLogout={handleLogout} />
        <div className="main-content">
          <Header activePage={activePage} />
          <main className="content"><AdminDashboard /></main>
        </div>
      </div>
    )
  }

  if (user.role === 'admin' && activePage === 'users') {
    return (
      <div className="app-container">
        <Sidebar activePage={activePage} onNavigate={setActivePage} user={user} onLogout={handleLogout} />
        <div className="main-content">
          <Header activePage={activePage} />
          <main className="content"><UserManagement /></main>
        </div>
      </div>
    )
  }

  if (activePage === 'storage') {
    return (
      <div className="app-container">
        <Sidebar activePage={activePage} onNavigate={setActivePage} user={user} onLogout={handleLogout} />
        <div className="main-content">
          <Header activePage={activePage} />
          <main className="content"><StoragePage /></main>
        </div>
      </div>
    )
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard files={files} onUpload={handleUpload} user={user} />
      case 'files': return <FileManager files={files} onDelete={handleDelete} onDownload={handleDownload} onShare={handleShare} />
      case 'upload': return <UploadZone onUpload={handleUpload} isUploading={isUploading} />
      case 'security': return <SecurityCenter />
      case 'blockchain': return <BlockchainExplorer />
      default: return <Dashboard files={files} onUpload={handleUpload} user={user} />
    }
  }

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} onNavigate={setActivePage} user={user} onLogout={handleLogout} />
      <div className="main-content">
        <Header activePage={activePage} />
        <main className="content">{renderPage()}</main>
      </div>
    </div>
  )
}

export default App
