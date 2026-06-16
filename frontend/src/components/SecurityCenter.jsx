import { useState } from 'react'
import { Shield, Key, Eye, Lock, CheckCircle, RefreshCw, AlertTriangle, Copy, Download, Zap, Sparkles } from 'lucide-react'

const SecurityCenter = () => {
  const [showRecovery, setShowRecovery] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useState(() => {
    setTimeout(() => setIsLoaded(true), 100)
  }, [])

  const recoveryPhrase = ['vault', 'crystal', 'quantum', 'nebula', 'cipher', 'prism', 'zenith', 'aurora', 'stellar', 'crypto', 'matrix', 'vector', 'helix', 'omega', 'delta']

  const copyRecoveryPhrase = () => {
    navigator.clipboard.writeText(recoveryPhrase.join(' '))
  }

  const statsData = [
    { icon: Shield, label: 'Encryption Active', value: 'AES-256', trend: 'All files protected', color: 'green', delay: 0 },
    { icon: Key, label: 'Recovery Words', value: '15', trend: 'Stored securely', color: 'teal', delay: 1 },
    { icon: Eye, label: 'Monitoring', value: '24/7', trend: 'Active threat detection', color: 'coral', delay: 2 },
    { icon: CheckCircle, label: 'Integrity Score', value: '100%', trend: 'No tampering detected', color: 'gold', delay: 3 }
  ]

  return (
    <div className={`animate-fade-in ${isLoaded ? '' : 'opacity-0'}`}>
      {/* Animated Background */}
      <div className="particles-container">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="particle" style={{ left: `${15 + i * 18}%`, animationDelay: `${i * 3}s`, animationDuration: `${18 + i * 2}s` }} />
        ))}
      </div>

      {/* Page Title */}
      <div style={{ marginBottom: '24px', opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.5s ease' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <Zap size={24} style={{ color: 'var(--teal-400)' }} />
          Security Center
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Protect your files with enterprise-grade encryption</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        {statsData.map((stat, idx) => (
          <div key={idx} className={`stat-card ${stat.color === 'teal' ? 'violet' : stat.color === 'green' ? 'green' : stat.color === 'gold' ? 'gold' : ''}`} style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'translateY(0)' : 'translateY(30px)', transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${stat.delay * 0.1}s` }}>
            <div className={`stat-icon ${stat.color}`}><stat.icon size={24} /></div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-trend up"><span>{stat.trend}</span></div>
          </div>
        ))}
      </div>

      {/* Security Panel */}
      <div className="security-panel" style={{ opacity: isLoaded ? 1 : 0, transform: isLoaded ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.5s ease 0.3s' }}>
        {/* Encryption Status Card */}
        <div className="security-card">
          <div className="security-card-header">
            <div className="security-icon"><Lock size={24} /></div>
            <div>
              <div className="security-title">Encryption Status</div>
              <div className="security-subtitle">AES-256-CBC with random IV</div>
            </div>
          </div>
          <div className="security-status">
            <div className="security-status-dot" />
            <div className="security-status-text">All systems operational</div>
          </div>
          <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)', padding: '16px', marginBottom: '16px', border: '1px solid var(--bg-border)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[{ label: 'Algorithm', value: 'AES-256-CBC' }, { label: 'Key Exchange', value: 'ECDH P-384' }, { label: 'Hash Function', value: 'SHA-256' }, { label: 'Signature', value: 'ECDSA' }].map((item, idx) => (
                <div key={idx}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '4px' }}>{item.label}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-400)', fontWeight: 500 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>
          <button className="btn btn-secondary" style={{ width: '100%' }}>
            <RefreshCw size={16} />Rotate Keys
          </button>
        </div>

        {/* Recovery Phrase Card */}
        <div className="security-card">
          <div className="security-card-header">
            <div className="security-icon" style={{ background: 'rgba(232, 93, 76, 0.15)', color: 'var(--accent-400)' }}><Key size={24} /></div>
            <div>
              <div className="security-title">Recovery Phrase</div>
              <div className="security-subtitle">15-word backup key</div>
            </div>
          </div>
          <div className="security-status" style={{ marginBottom: '16px' }}>
            <div className="security-status-dot" style={{ background: 'var(--status-warning)' }} />
            <div className="security-status-text" style={{ color: 'var(--status-warning)' }}>Store securely - never share</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', background: 'rgba(232, 168, 56, 0.1)', borderRadius: 'var(--radius-md)', marginBottom: '16px', border: '1px solid rgba(232, 168, 56, 0.2)' }}>
            <AlertTriangle size={18} style={{ color: 'var(--status-warning)' }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--status-warning)' }}>Never share your recovery phrase!</span>
          </div>
          {showRecovery ? (
            <div className="recovery-phrase" style={{ marginBottom: '16px' }}>
              {recoveryPhrase.map((word, idx) => (
                <span key={idx} className="recovery-word" style={{ transition: 'all 0.2s ease' }}>{idx + 1}. {word}</span>
              ))}
            </div>
          ) : (
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', padding: '24px', textAlign: 'center', marginBottom: '16px', border: '1px solid var(--bg-border)' }}>
              <div style={{ fontSize: '1.5rem', color: 'var(--text-tertiary)', letterSpacing: '8px', fontFamily: 'var(--font-mono)' }}>* * * * * * * *</div>
            </div>
          )}
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowRecovery(!showRecovery)}><Eye size={16} />{showRecovery ? 'Hide' : 'Reveal'}</button>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={copyRecoveryPhrase}><Copy size={16} />Copy</button>
            <button className="btn btn-secondary" style={{ flex: 1 }}><Download size={16} />Export</button>
          </div>
        </div>

        {/* Threat Detection Card */}
        <div className="security-card">
          <div className="security-card-header">
            <div className="security-icon" style={{ background: 'rgba(92, 184, 92, 0.15)', color: 'var(--status-success)' }}><Shield size={24} /></div>
            <div>
              <div className="security-title">Threat Detection</div>
              <div className="security-subtitle">Real-time monitoring</div>
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            {[{ name: 'Malware Scanner', status: 'active', scan: 'Last scan: 2 min ago' }, { name: 'Intrusion Detection', status: 'active', scan: 'Monitoring all traffic' }, { name: 'Integrity Monitor', status: 'active', scan: 'All files verified' }, { name: 'Access Logger', status: 'active', scan: '12 events today' }].map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', marginBottom: '8px', border: '1px solid var(--bg-border)', transition: 'all 0.3s ease' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--status-success)', animation: 'pulse 2s infinite' }} />
                  <span style={{ fontWeight: 500 }}>{item.name}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{item.scan}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', background: 'rgba(92, 184, 92, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(92, 184, 92, 0.2)' }}>
            <CheckCircle size={18} style={{ color: 'var(--status-success)' }} />
            <span style={{ fontSize: '0.85rem', color: 'var(--status-success)' }}>No threats detected in the last 30 days</span>
          </div>
        </div>

        {/* Network Security Card */}
        <div className="security-card">
          <div className="security-card-header">
            <div className="security-icon"><Shield size={24} /></div>
            <div>
              <div className="security-title">Network Security</div>
              <div className="security-subtitle">Blockchain connection</div>
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            {[{ label: 'Connection', value: 'Encrypted (TLS 1.3)' }, { label: 'Node Status', value: 'Connected (8 peers)' }, { label: 'Block Height', value: '18,492,731' }, { label: 'Latency', value: '24ms' }].map((item, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--bg-border)' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>{item.value}</span>
                  <CheckCircle size={14} style={{ color: 'var(--status-success)' }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {['US-East', 'EU-West', 'Asia-Pacific'].map((region, idx) => (
              <div key={idx} style={{ textAlign: 'center', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--bg-border)', transition: 'all 0.3s ease' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--status-success)', margin: '0 auto 8px' }} />
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{region}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .opacity-0 { opacity: 0; }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
      `}</style>
    </div>
  )
}

export default SecurityCenter
