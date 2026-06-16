import { useState, useEffect } from 'react'
import { Users, Plus, Edit2, Trash2, Shield, CheckCircle, XCircle, Search, Wallet, X } from 'lucide-react'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('create')
  const [selectedUser, setSelectedUser] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')

  const [formData, setFormData] = useState({
    username: '', email: '', password: '', role: 'user', solanaWallet: '', status: 'active'
  })

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users')
      const data = await response.json()
      setUsers(data.users)
    } catch (error) {
      // Use mock data if API fails
      setUsers([
        { id: '1', username: 'admin', email: 'admin@ibldrive.io', role: 'admin', status: 'active', storageUsed: 0, maxStorage: 10 * 1024 * 1024 * 1024, solanaWallet: '' },
        { id: '2', username: 'john_doe', email: 'john@example.com', role: 'user', status: 'active', storageUsed: 512 * 1024 * 1024, maxStorage: 2 * 1024 * 1024 * 1024, solanaWallet: '' },
        { id: '3', username: 'jane_smith', email: 'jane@example.com', role: 'manager', status: 'active', storageUsed: 256 * 1024 * 1024, maxStorage: 5 * 1024 * 1024 * 1024, solanaWallet: '' }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setModalType('create')
    setFormData({ username: '', email: '', password: '', role: 'user', solanaWallet: '', status: 'active' })
    setShowModal(true)
  }

  const handleEdit = (user) => {
    setModalType('edit')
    setSelectedUser(user)
    setFormData({
      username: user.username,
      email: user.email,
      password: '',
      role: user.role,
      solanaWallet: user.solanaWallet || '',
      status: user.status
    })
    setShowModal(true)
  }

  const handleDelete = (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) return
    setUsers(prev => prev.filter(u => u.id !== userId))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (modalType === 'create') {
      const newUser = {
        id: Date.now().toString(),
        username: formData.username,
        email: formData.email,
        role: formData.role,
        status: formData.status,
        solanaWallet: formData.solanaWallet,
        storageUsed: 0,
        maxStorage: formData.role === 'admin' ? 10 * 1024 * 1024 * 1024 : 
                   formData.role === 'manager' ? 5 * 1024 * 1024 * 1024 : 
                   2 * 1024 * 1024 * 1024
      }
      setUsers(prev => [...prev, newUser])
    } else {
      setUsers(prev => prev.map(u => {
        if (u.id === selectedUser.id) {
          return {
            ...u,
            username: formData.username,
            email: formData.email,
            role: formData.role,
            status: formData.status,
            solanaWallet: formData.solanaWallet,
            maxStorage: formData.role === 'admin' ? 10 * 1024 * 1024 * 1024 : 
                       formData.role === 'manager' ? 5 * 1024 * 1024 * 1024 : 
                       2 * 1024 * 1024 * 1024
          }
        }
        return u
      }))
    }
    setShowModal(false)
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || user.role === filterRole
    return matchesSearch && matchesRole
  })

  const getRoleBadge = (role) => {
    const colors = {
      admin: { bg: 'rgba(0, 180, 216, 0.15)', color: 'var(--accent-primary)' },
      manager: { bg: 'rgba(99, 102, 241, 0.15)', color: 'var(--accent-secondary)' },
      user: { bg: 'rgba(16, 185, 129, 0.15)', color: 'var(--status-success)' }
    }
    return colors[role] || colors.user
  }

  const formatBytes = (bytes) => {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
        <div className="loading-spinner" />
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-xl)' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>User Management</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{users.length} users registered</p>
        </div>
        <button className="btn btn-primary" onClick={handleCreate}>
          <Plus size={18} />Add User
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        <div className="stat-card">
          <div className="stat-icon cyan"><Users size={22} /></div>
          <div className="stat-value">{users.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card violet">
          <div className="stat-icon violet"><Shield size={22} /></div>
          <div className="stat-value">{users.filter(u => u.role === 'admin').length}</div>
          <div className="stat-label">Admins</div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green"><CheckCircle size={22} /></div>
          <div className="stat-value">{users.filter(u => u.status === 'active').length}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon orange"><Wallet size={22} /></div>
          <div className="stat-value">{users.filter(u => u.role === 'manager').length}</div>
          <div className="stat-label">Managers</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
        <div className="search-box" style={{ flex: 1 }}>
          <Search size={18} style={{ color: 'var(--text-tertiary)' }} />
          <input type="text" placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', width: '100%' }} />
        </div>
        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--bg-border)', borderRadius: 'var(--radius-md)', padding: '10px 16px', color: 'var(--text-primary)', cursor: 'pointer' }}>
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="user">User</option>
        </select>
      </div>

      {/* Users Table */}
      <div className="card" style={{ padding: 0 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--bg-border)', background: 'var(--bg-tertiary)' }}>
              <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>User</th>
              <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Role</th>
              <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Storage</th>
              <th style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Status</th>
              <th style={{ padding: '14px 16px', textAlign: 'right', fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => {
              const roleStyle = getRoleBadge(user.role)
              return (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--bg-border)' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: roleStyle.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: roleStyle.color, fontWeight: 600 }}>{user.username.charAt(0).toUpperCase()}</div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{user.username}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, background: roleStyle.bg, color: roleStyle.color, textTransform: 'capitalize' }}>{user.role}</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{formatBytes(user.storageUsed)} / {formatBytes(user.maxStorage)}</div>
                    <div style={{ width: '100px', height: '4px', background: 'var(--bg-tertiary)', borderRadius: '2px', marginTop: '6px' }}>
                      <div style={{ width: `${(user.storageUsed / user.maxStorage) * 100}%`, height: '100%', background: 'var(--gradient-primary)', borderRadius: '2px' }} />
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {user.status === 'active' ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--status-success)', fontSize: '0.85rem' }}><CheckCircle size={16} />Active</span>
                    ) : (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--status-warning)', fontSize: '0.85rem' }}><XCircle size={16} />Inactive</span>
                    )}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                      <button className="file-action-btn" onClick={() => handleEdit(user)}><Edit2 size={14} /></button>
                      <button className="file-action-btn danger" onClick={() => handleDelete(user.id)}><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3 className="modal-title">{modalType === 'create' ? 'Create New User' : 'Edit User'}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', fontSize: '1.5rem' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 'var(--space-md)' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Username</label>
                <input type="text" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} required className="input" />
              </div>

              <div style={{ marginBottom: 'var(--space-md)' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Email</label>
                <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="input" />
              </div>

              <div style={{ marginBottom: 'var(--space-md)' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>{modalType === 'create' ? 'Password' : 'New Password (leave blank to keep current)'}</label>
                <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} {...(modalType === 'create' && { required: true })} className="input" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Role</label>
                  <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="select">
                    <option value="user">User</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Status</label>
                  <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="select">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{modalType === 'create' ? 'Create User' : 'Save Changes'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserManagement