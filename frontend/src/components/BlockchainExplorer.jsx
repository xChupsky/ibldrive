import { useState } from 'react'
import { Globe, Database, Activity, Upload, Shield, Key, Box, ArrowUpRight, Sparkles, Zap } from 'lucide-react'

const BlockchainExplorer = () => {
  const [activeTab, setActiveTab] = useState('transactions')
  const [isLoaded, setIsLoaded] = useState(false)

  useState(() => {
    setTimeout(() => setIsLoaded(true), 100)
  }, [])

  const transactions = [
    { hash: '0x7f3a9b2c4d5e6f8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2', type: 'upload', file: 'Financial_Report_Q1_2026.pdf', time: '2 min ago', gas: '0.0023 ETH' },
    { hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1', type: 'verify', file: 'Contract_Agreement_v2.docx', time: '15 min ago', gas: '0.0012 ETH' },
    { hash: '0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8', type: 'encrypt', file: 'Product_Launch_Video.mp4', time: '1 hour ago', gas: '0.0034 ETH' },
    { hash: '0x5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5', type: 'upload', file: 'Architecture_Diagram.png', time: '3 hours ago', gas: '0.0018 ETH' },
    { hash: '0x2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1', type: 'verify', file: 'Employee_Handbook.pdf', time: '5 hours ago', gas: '0.0011 ETH' }
  ]

  const blocks = [
    { number: 18492731, txCount: 142, time: '12 sec ago', size: '1.2 MB' },
    { number: 18492730, txCount: 128, time: '14 sec ago', size: '1.1 MB' },
    { number: 18492729, txCount: 156, time: '15 sec ago', size: '1.4 MB' },
    { number: 18492728, txCount: 134, time: '13 sec ago', size: '1.3 MB' },
    { number: 18492727, txCount: 118, time: '12 sec ago', size: '1.0 MB' }
  ]

  const statsData = [
    { icon: Box, label: 'Block Height', value: '18,492,731', trend: '+5 in last hour', color: 'coral', delay: 0 },
    { icon: Activity, label: 'Transactions Today', value: '678', trend: '+12% vs yesterday', color: 'teal', delay: 1 },
    { icon: Database, label: 'Avg Block Time', value: '24ms', trend: 'Optimized', color: 'green', delay: 2 },
    { icon: Globe, label: 'Network Peers', value: '8', trend: 'All connected', color: 'gold', delay: 3 }
  ]

  return (
    <div className={`animate-fade-in ${isLoaded ? '' : 'opacity-0'}`}>
      {/* Animated Background */}
      <div className="particles-container">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${10 + i * 20}%`,
              animationDelay: `${i * 3}s`,
              animationDuration: `${20 + i * 2}s`
            }}
          />
        ))}
      </div>

      {/* Page Title */}
      <div style={{
        marginBottom: '24px',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s ease'
      }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.6rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '4px'
        }}>
          <Zap size={24} style={{ color: 'var(--teal-400)' }} />
          Blockchain Explorer
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Real-time network statistics and transaction history
        </p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: '24px' }}>
        {statsData.map((stat, idx) => (
          <div
            key={idx}
            className={`stat-card ${stat.color === 'teal' ? 'violet' : stat.color === 'green' ? 'green' : stat.color === 'gold' ? 'gold' : ''}`}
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

      {/* Main Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        gap: '24px',
        opacity: isLoaded ? 1 : 0,
        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.5s ease 0.3s'
      }}>
        <div>
          {/* Tab Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <button
              className={`btn ${activeTab === 'transactions' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('transactions')}
              style={{ transition: 'all 0.3s ease' }}
            >
              <Shield size={16} />
              Transactions
            </button>
            <button
              className={`btn ${activeTab === 'blocks' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('blocks')}
              style={{ transition: 'all 0.3s ease' }}
            >
              <Box size={16} />
              Blocks
            </button>
          </div>

          {/* Transaction/Block List */}
          <div className="card" style={{ padding: 0 }}>
            {activeTab === 'transactions' ? transactions.map((tx, idx) => (
              <div key={idx} className="tx-item" style={{ animationDelay: `${idx * 0.1}s`, cursor: 'pointer' }}>
                <div className={`tx-icon ${tx.type}`}>
                  {tx.type === 'upload' && <Upload size={18} />}
                  {tx.type === 'verify' && <Shield size={18} />}
                  {tx.type === 'encrypt' && <Key size={18} />}
                </div>
                <div className="tx-info">
                  <div className="tx-type">
                    {tx.type === 'upload' && 'File Uploaded'}
                    {tx.type === 'verify' && 'File Verified'}
                    {tx.type === 'encrypt' && 'File Encrypted'}
                    <span style={{ color: 'var(--text-tertiary)', fontWeight: 400, marginLeft: '8px' }}>{tx.file}</span>
                  </div>
                  <div className="tx-hash">{tx.hash}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-400)', marginBottom: '4px', fontWeight: 600 }}>{tx.gas}</div>
                  <div className="tx-time">{tx.time}</div>
                </div>
              </div>
            )) : blocks.map((block, idx) => (
              <div key={idx} className="tx-item" style={{ animationDelay: `${idx * 0.1}s`, cursor: 'pointer' }}>
                <div className="tx-icon" style={{ background: 'rgba(32, 118, 118, 0.2)', color: 'var(--teal-400)' }}>
                  <Box size={18} />
                </div>
                <div className="tx-info">
                  <div className="tx-type">Block #{block.number.toLocaleString()}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{block.txCount} transactions - {block.size}</div>
                </div>
                <div className="tx-time">{block.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="block-info" style={{ marginBottom: '16px' }}>
            <div className="block-header">
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '4px' }}>
                  <Sparkles size={12} style={{ marginRight: '4px', color: 'var(--accent-400)' }} />
                  Latest Block
                </div>
                <div className="block-number">#{blocks[0].number.toLocaleString()}</div>
              </div>
              <span className="block-badge">Confirmed</span>
            </div>
            <div className="block-details">
              {[{ label: 'Timestamp', value: blocks[0].time }, { label: 'Transactions', value: blocks[0].txCount }, { label: 'Size', value: blocks[0].size }, { label: 'Gas Used', value: '15,234,567' }, { label: 'Gas Limit', value: '30,000,000' }].map((item, idx) => (
                <div key={idx} className="block-detail-row">
                  <span className="block-detail-label">{item.label}</span>
                  <span className="block-detail-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="card-title"><Database size={18} />Smart Contract</div>
            </div>
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-lg)', padding: '16px', marginBottom: '16px', border: '1px solid var(--bg-border)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '8px' }}>Contract Address</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--teal-400)', wordBreak: 'break-all' }}>0x742d35Cc6634C0532925a3b844Bc9e7595f12345</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[{ label: 'Files Stored', value: '847' }, { label: 'Total Shards', value: '6,776' }, { label: 'Network Nodes', value: '8' }, { label: 'Uptime', value: '99.99%' }].map((item, idx) => (
                <div key={idx} style={{ padding: '14px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--bg-border)', transition: 'all 0.3s ease' }}>
                  <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{item.value}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)', marginTop: '4px' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`.opacity-0 { opacity: 0; }`}</style>
    </div>
  )
}

export default BlockchainExplorer
