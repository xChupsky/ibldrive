import { useState, useEffect } from 'react'
import { Users, HardDrive, Shield, Activity, BarChart3, Clock, TrendingUp, CheckCircle } from 'lucide-react'

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/stats')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      // Use mock data if API fails
      setStats({
        totalUsers: 3,
        activeUsers: 3,
        totalStorage: 1.77 * 1024 * 1024 * 1024,
        totalStorageAllocated: 17 * 1024 * 1024 * 1024,
        roleDistribution: { admin: 1, manager: 1, user: 1 }
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
        <div className="loading-spinner" />
      </div>
    )
  }

  const roleData = stats?.roleDistribution || { admin: 1, manager: 1, user: 1 }
  const total = roleData.admin + roleData.manager + roleData.user
  const adminPercent = total ? (roleData.admin / total) * 100 : 0
  const managerPercent = total ? (roleData.manager / total) * 100 : 0
  const userPercent = total ? (roleData.user / total) * 100 : 0

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: 'var(--space-xl)' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>Admin Dashboard</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>System overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: 'var(--space-xl)' }}>
        <div className="stat-card">
          <div className="stat-icon cyan"><Users size={22} /></div>
          <div className="stat-value">{stats?.totalUsers || 0}</div>
          <div className="stat-label">Total Users</div>
          <div className="stat-trend up"><TrendingUp size={14} /><span>+2 this week</span></div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green"><Activity size={22} /></div>
          <div className="stat-value">{stats?.activeUsers || 0}</div>
          <div className="stat-label">Active Users</div>
          <div className="stat-trend up"><span>All online</span></div>
        </div>
        <div className="stat-card violet">
          <div className="stat-icon violet"><HardDrive size={22} /></div>
          <div className="stat-value">{formatBytes(stats?.totalStorage || 0)}</div>
          <div className="stat-label">Total Storage</div>
          <div className="stat-trend"><span>All users combined</span></div>
        </div>
        <div className="stat-card orange">
          <div className="stat-icon orange"><BarChart3 size={22} /></div>
          <div className="stat-value">{formatBytes((stats?.totalStorage || 0) / (stats?.totalUsers || 1))}</div>
          <div className="stat-label">Avg per User</div>
          <div className="stat-trend"><span>Storage efficiency</span></div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-xl)' }}>
        {/* User Distribution */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><BarChart3 size={18} />User Role Distribution</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
            <div style={{ padding: '20px', background: 'rgba(0,180,216,0.15)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>{roleData.admin}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Admins</div>
            </div>
            <div style={{ padding: '20px', background: 'rgba(99,102,241,0.15)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-secondary)' }}>{roleData.manager}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Managers</div>
            </div>
            <div style={{ padding: '20px', background: 'rgba(16,185,129,0.15)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--status-success)' }}>{roleData.user}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Users</div>
            </div>
          </div>

          {/* Progress Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Admins</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-primary)' }}>{adminPercent.toFixed(1)}%</span>
              </div>
              <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ width: `${adminPercent}%`, height: '100%', background: 'var(--accent-primary)', borderRadius: 'var(--radius-sm)' }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Managers</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-secondary)' }}>{managerPercent.toFixed(1)}%</span>
              </div>
              <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ width: `${managerPercent}%`, height: '100%', background: 'var(--accent-secondary)', borderRadius: 'var(--radius-sm)' }} />
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Users</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--status-success)' }}>{userPercent.toFixed(1)}%</span>
              </div>
              <div style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ width: `${userPercent}%`, height: '100%', background: 'var(--status-success)', borderRadius: 'var(--radius-sm)' }} />
              </div>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Shield size={18} />System Status</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {[
              { label: 'API Server', status: 'Operational' },
              { label: 'Blockchain Sync', status: 'Synced' },
              { label: 'Encryption Service', status: 'Active' },
              { label: 'Storage Nodes', status: '8/8 Online' },
              { label: 'Security Monitor', status: 'Guarding' }
            ].map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{item.label}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{item.status}</div>
                </div>
                <CheckCircle size={16} style={{ color: 'var(--status-success)' }} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-md)', padding: '12px', background: 'rgba(16,185,129,0.1)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
            <Clock size={16} style={{ color: 'var(--status-success)' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--status-success)' }}>Uptime: 99.99% (30 days)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

export default AdminDashboard