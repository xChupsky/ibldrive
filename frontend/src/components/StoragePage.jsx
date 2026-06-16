import { useState, useEffect } from 'react'
import Modal from './Modal'
import StorageUpgrade from './StorageUpgrade'
import { HardDrive, Zap, Wallet, CreditCard, Check, Clock, TrendingUp } from 'lucide-react'

const StoragePage = () => {
  const [storageInfo, setStorageInfo] = useState({ used: 0, max: 0, percent: 0, subscription: 'free' })
  const [showUpgrade, setShowUpgrade] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStorageInfo()
  }, [])

  const fetchStorageInfo = async () => {
    try {
      const res = await fetch('/api/storage/info')
      const data = await res.json()
      setStorageInfo({
        used: data.storageUsed,
        max: data.maxStorage,
        percent: data.usedPercent,
        subscription: data.subscription
      })
    } catch (error) {
      console.error('Failed to fetch storage info:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatBytes = (bytes) => {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
  }

  const getPlanColor = () => {
    switch (storageInfo.subscription) {
      case 'enterprise': return 'var(--accent-orange)'
      case 'pro': return 'var(--accent-violet)'
      case 'basic': return 'var(--accent-green)'
      default: return 'var(--text-secondary)'
    }
  }

  const getPlanName = () => {
    switch (storageInfo.subscription) {
      case 'enterprise': return 'Enterprise'
      case 'pro': return 'Pro'
      case 'basic': return 'Basic'
      default: return 'Free'
    }
  }

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
        <div className="loading-spinner" />
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.5rem',
          fontWeight: 600,
          marginBottom: '4px'
        }}>
          Storage Management
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Manage your storage and upgrade with Solana
        </p>
      </div>

      {/* Current Plan Card */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '8px'
            }}>
              <div style={{
                padding: '8px 16px',
                background: `${getPlanColor()}20`,
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: 600,
                color: getPlanColor()
              }}>
                {getPlanName()} Plan
              </div>
              {storageInfo.subscription === 'free' && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                  Upgrade to unlock more space
                </span>
              )}
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 700 }}>
              {formatBytes(storageInfo.used)} <span style={{ fontSize: '1rem', color: 'var(--text-tertiary)' }}>/</span> {formatBytes(storageInfo.max)}
            </div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowUpgrade(true)}
          >
            <Zap size={18} />
            {storageInfo.subscription === 'free' ? 'Upgrade Now' : 'Change Plan'}
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Storage Used
            </span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              {storageInfo.percent}%
            </span>
          </div>
          <div style={{
            width: '100%',
            height: '12px',
            background: 'var(--bg-tertiary)',
            borderRadius: '6px',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${storageInfo.percent}%`,
              height: '100%',
              background: storageInfo.percent >= 80
                ? 'var(--accent-orange)'
                : 'var(--gradient-cyan)',
              borderRadius: '6px',
              transition: 'width 0.5s ease'
            }} />
          </div>
        </div>

        {/* Quick Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          paddingTop: '16px',
          borderTop: '1px solid var(--bg-border)'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
              <TrendingUp size={16} style={{ color: 'var(--accent-green)' }} />
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                {formatBytes(storageInfo.max - storageInfo.used)}
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Available</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
              <Check size={16} style={{ color: 'var(--accent-cyan)' }} />
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                8
              </span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Shards per File</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
              <Clock size={16} style={{ color: 'var(--accent-violet)' }} />
              <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>AES-256</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Encryption</div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid-2" style={{ marginBottom: '24px' }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <HardDrive size={18} />
              Storage Features
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { label: 'AES-256 Encryption', desc: 'Military-grade security' },
              { label: 'Distributed Sharding', desc: '8-node redundancy' },
              { label: 'Blockchain Verification', desc: 'Immutable audit trail' },
              { label: 'Auto-Backup', desc: 'Real-time protection' }
            ].map((item, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: 'var(--bg-tertiary)',
                borderRadius: '10px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(0, 229, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Check size={20} style={{ color: 'var(--accent-cyan)' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <CreditCard size={18} />
              Payment Options
            </div>
          </div>
          <div style={{
            padding: '20px',
            background: 'rgba(153, 102, 255, 0.1)',
            borderRadius: '12px',
            textAlign: 'center',
            marginBottom: '16px'
          }}>
            <Wallet size={40} style={{ color: '#9945FF', marginBottom: '12px' }} />
            <div style={{ fontWeight: 600, marginBottom: '8px' }}>Pay with Solana</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Fast, secure, and low fees. Pay with your Solana wallet.
            </div>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '0.8rem',
            color: 'var(--text-tertiary)'
          }}>
            <Check size={14} style={{ color: 'var(--accent-green)' }} />
            Instant activation
            <span style={{ margin: '0 8px' }}>•</span>
            <Check size={14} style={{ color: 'var(--accent-green)' }} />
            No gas fees
            <span style={{ margin: '0 8px' }}>•</span>
            <Check size={14} style={{ color: 'var(--accent-green)' }} />
            Cancel anytime
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      <Modal
        isOpen={showUpgrade}
        onClose={() => setShowUpgrade(false)}
        title="Upgrade Storage"
        size="md"
      >
        <StorageUpgrade onClose={() => {
          setShowUpgrade(false)
          fetchStorageInfo()
        }} />
      </Modal>
    </div>
  )
}

export default StoragePage