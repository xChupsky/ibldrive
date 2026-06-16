import { useState, useEffect, useCallback } from 'react'
import {
  HardDrive, Zap, Check, Wallet, CreditCard, ArrowUp,
  X, AlertCircle, Loader, ChevronRight, Shield, Sparkles,
  Clock, RefreshCw, Wallet2, Link, LogOut
} from 'lucide-react'
import WalletService from '../services/walletService'

const StorageUpgrade = ({ onClose }) => {
  const [plans, setPlans] = useState([])
  const [currentStorage, setCurrentStorage] = useState({ used: 0, max: 0, percent: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [paymentStep, setPaymentStep] = useState('plans')
  const [paymentData, setPaymentData] = useState(null)
  const [processing, setProcessing] = useState(false)

  // Wallet state
  const [connectedWallet, setConnectedWallet] = useState(null)
  const [walletType, setWalletType] = useState(null) // 'metamask' | 'phantom' | 'manual'
  const [walletMenuOpen, setWalletMenuOpen] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  // Listen for wallet changes
  useEffect(() => {
    if (WalletService.isMetaMaskInstalled()) {
      window.ethereum?.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          setConnectedWallet(null)
          setWalletType(null)
        }
      })
    }
  }, [])

  const fetchData = async () => {
    try {
      const [plansRes, storageRes] = await Promise.all([
        fetch('/api/storage/plans'),
        fetch('/api/storage/info')
      ])

      const plansData = await plansRes.json()
      const storageData = await storageRes.json()

      setPlans(plansData.plans)
      setCurrentStorage({
        used: storageData.storageUsed,
        max: storageData.maxStorage,
        percent: storageData.usedPercent,
        subscription: storageData.subscription
      })
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Helper function to extract Phantom error message
  const getPhantomErrorMessage = (error) => {
    // Phantom error format: { code: number, message: string }
    if (error && typeof error === 'object') {
      if (error.message) return error.message
      if (error.code === 4001) return 'User rejected the connection request'
      if (error.code === -32000) return 'User rejected the request'
      if (typeof error === 'string') return error
    }
    // Fallback for unknown error formats
    const msg = String(error)
    if (msg.includes('User rejected')) return 'Connection request was rejected'
    if (msg.includes('closed')) return 'Wallet popup was closed'
    return msg || 'Unknown error occurred'
  }

  const handleConnectMetaMask = async () => {
    try {
      const result = await WalletService.connectMetaMask()
      if (result.success) {
        setConnectedWallet(result.address)
        setWalletType('metamask')
        setWalletMenuOpen(false)
      }
    } catch (error) {
      alert(`MetaMask Error: ${error.message}`)
    }
  }

  const handleConnectPhantom = async () => {
    try {
      // Check if Phantom is installed first
      if (!WalletService.isPhantomInstalled()) {
        alert('Phantom wallet is not installed. Please install Phantom from phantom.app')
        return
      }

      const result = await WalletService.connectPhantom()
      if (result.success) {
        setConnectedWallet(result.address)
        setWalletType('phantom')
        setWalletMenuOpen(false)
      }
    } catch (error) {
      const errorMsg = getPhantomErrorMessage(error)
      alert(`Phantom Error: ${errorMsg}`)
    }
  }

  const handleManualWallet = (address) => {
    if (address && address.length >= 32) {
      setConnectedWallet(address)
      setWalletType('manual')
      setWalletMenuOpen(false)
    }
  }

  const handleDisconnect = async () => {
    if (walletType === 'phantom') {
      await WalletService.disconnectPhantom()
    }
    setConnectedWallet(null)
    setWalletType(null)
  }

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan)
    setPaymentStep('payment')
  }

  const handlePayment = async () => {
    if (!selectedPlan || !connectedWallet) return

    setProcessing(true)

    try {
      // Simulate blockchain payment
      const paymentTx = {
        id: `pay_${Date.now()}`,
        userId: 'current',
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        walletType,
        walletAddress: connectedWallet,
        amountSOL: selectedPlan.priceSOL,
        amountETH: selectedPlan.priceUSD / 2000, // Convert USD to ETH (simulated)
        amountUSD: selectedPlan.priceUSD,
        txHash: walletType === 'metamask' ? `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}` : `sol_${Date.now()}`,
        status: 'completed',
        createdAt: Date.now()
      }

      // Auto-verify for demo
      setTimeout(() => {
        setPaymentData(paymentTx)
        setPaymentStep('success')
        fetchData()
      }, 2000)

    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed: ' + error.message)
    } finally {
      setProcessing(false)
    }
  }

  const formatBytes = (bytes) => {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    return (bytes / (1024 * 1024 * 1024)).toFixed(1) + ' GB'
  }

  const getCurrentPlanName = () => {
    const plan = plans.find(p => p.id === currentStorage.subscription)
    return plan?.name || 'Free'
  }

  const getWalletIcon = () => {
    if (walletType === 'metamask') return '🦊'
    if (walletType === 'phantom') return '👻'
    return '📱'
  }

  if (loading) {
    return (
      <div style={{ minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Loader size={32} style={{ animation: 'spin 1s linear infinite', color: 'var(--accent-cyan)' }} />
      </div>
    )
  }

  return (
    <div>
      {/* Current Storage */}
      <div style={{
        background: 'var(--bg-tertiary)',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: '4px' }}>
              Current Plan: <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{getCurrentPlanName()}</span>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {formatBytes(currentStorage.used)} / {formatBytes(currentStorage.max)}
            </div>
          </div>
          <div style={{
            width: '100px',
            height: '100px',
            position: 'relative'
          }}>
            <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg-border)" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="40" fill="none" stroke="var(--accent-cyan)" strokeWidth="8"
                strokeDasharray={`${currentStorage.percent * 2.51} 251`}
                strokeLinecap="round"
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '1.2rem',
              fontWeight: 700,
              color: 'var(--accent-cyan)'
            }}>
              {currentStorage.percent}%
            </div>
          </div>
        </div>
      </div>

      {/* Plans */}
      {paymentStep === 'plans' && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <Sparkles size={20} style={{ color: 'var(--accent-violet)' }} />
            <span style={{ fontWeight: 600 }}>Upgrade Your Storage</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {plans.map((plan) => {
              const isCurrent = currentStorage.subscription === plan.id
              const isSelected = selectedPlan?.id === plan.id

              return (
                <div
                  key={plan.id}
                  onClick={() => !isCurrent && setSelectedPlan(plan)}
                  style={{
                    padding: '20px',
                    background: isSelected ? 'rgba(0, 229, 255, 0.1)' : 'var(--bg-tertiary)',
                    border: `2px solid ${isSelected ? 'var(--accent-cyan)' : 'var(--bg-border)'}`,
                    borderRadius: '16px',
                    cursor: isCurrent ? 'not-allowed' : 'pointer',
                    opacity: isCurrent ? 0.6 : 1,
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '48px', height: '48px', borderRadius: '12px',
                        background: plan.id === 'basic' ? 'rgba(0, 255, 136, 0.1)' :
                                    plan.id === 'pro' ? 'rgba(123, 97, 255, 0.1)' :
                                    'rgba(255, 107, 53, 0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <Zap size={24} style={{
                          color: plan.id === 'basic' ? 'var(--accent-green)' :
                                 plan.id === 'pro' ? 'var(--accent-violet)' : 'var(--accent-orange)'
                        }} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{plan.name}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {formatBytes(plan.storage)} Storage
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
                        {plan.priceSOL} SOL
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        ${plan.priceUSD} USD
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: isSelected && !isCurrent ? '16px' : '0' }}>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        <Check size={14} style={{ color: 'var(--accent-green)' }} />
                        {feature}
                      </div>
                    ))}
                  </div>

                  {isCurrent && (
                    <div style={{
                      marginTop: '12px', padding: '8px 16px',
                      background: 'rgba(0, 255, 136, 0.1)', borderRadius: '8px',
                      fontSize: '0.85rem', color: 'var(--accent-green)', textAlign: 'center'
                    }}>
                      Current Plan
                    </div>
                  )}

                  {isSelected && !isCurrent && (
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: '16px' }} onClick={() => handleSelectPlan(plan)}>
                      Select {plan.name} Plan <ChevronRight size={18} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </>
      )}

      {/* Payment Step */}
      {paymentStep === 'payment' && selectedPlan && (
        <div>
          <button
            onClick={() => setPaymentStep('plans')}
            style={{
              background: 'none', border: 'none', color: 'var(--text-secondary)',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px',
              marginBottom: '16px', fontSize: '0.9rem'
            }}
          >
            ← Back to plans
          </button>

          <div style={{
            background: 'var(--bg-tertiary)', borderRadius: '16px',
            padding: '24px', marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{
                width: '56px', height: '56px', borderRadius: '14px',
                background: 'rgba(153, 102, 255, 0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Shield size={28} style={{ color: '#9945FF' }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{selectedPlan.name} Plan</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {formatBytes(selectedPlan.storage)} Secure Storage
                </div>
              </div>
            </div>

            {/* Payment Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Amount (SOL)</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
                  {selectedPlan.priceSOL} SOL
                </div>
              </div>
              <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '4px' }}>Amount (ETH)</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
                  {(selectedPlan.priceUSD / 2000).toFixed(4)} ETH
                </div>
              </div>
            </div>

            {/* Wallet Connection */}
            <div style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Connect Wallet to Pay
              </div>

              {connectedWallet ? (
                <div style={{
                  padding: '16px',
                  background: walletType === 'metamask' ? 'rgba(255, 167, 38, 0.1)' :
                             walletType === 'phantom' ? 'rgba(153, 102, 255, 0.1)' :
                             'rgba(0, 229, 255, 0.1)',
                  borderRadius: '12px',
                  border: `1px solid ${walletType === 'metamask' ? 'rgba(255, 167, 38, 0.3)' :
                                    walletType === 'phantom' ? 'rgba(153, 102, 255, 0.3)' :
                                    'rgba(0, 229, 255, 0.3)'}`
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '1.5rem' }}>{getWalletIcon()}</span>
                      <div>
                        <div style={{ fontWeight: 600, textTransform: 'capitalize' }}>
                          {walletType === 'metamask' ? 'MetaMask' : walletType === 'phantom' ? 'Phantom' : 'Manual'}
                        </div>
                        <div style={{
                          fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
                          color: 'var(--text-secondary)', wordBreak: 'break-all'
                        }}>
                          {walletType === 'manual' ? connectedWallet : `${connectedWallet.slice(0, 6)}...${connectedWallet.slice(-4)}`}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleDisconnect}
                      style={{
                        padding: '8px 12px', background: 'rgba(255, 107, 53, 0.1)',
                        border: '1px solid rgba(255, 107, 53, 0.3)', borderRadius: '8px',
                        color: 'var(--accent-orange)', fontSize: '0.8rem', cursor: 'pointer'
                      }}
                    >
                      <LogOut size={14} />
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* MetaMask Button */}
                  <button
                    onClick={handleConnectMetaMask}
                    disabled={!WalletService.isMetaMaskInstalled()}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '16px', background: 'rgba(255, 167, 38, 0.1)',
                      border: '1px solid rgba(255, 167, 38, 0.3)', borderRadius: '12px',
                      cursor: WalletService.isMetaMaskInstalled() ? 'pointer' : 'not-allowed',
                      opacity: WalletService.isMetaMaskInstalled() ? 1 : 0.5
                    }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>🦊</span>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 600, color: '#F6851B' }}>MetaMask</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        {WalletService.isMetaMaskInstalled() ? 'Pay with Ethereum' : 'Not installed'}
                      </div>
                    </div>
                    {WalletService.isMetaMaskInstalled() && <Check size={18} style={{ marginLeft: 'auto', color: '#F6851B' }} />}
                  </button>

                  {/* Phantom Button */}
                  <button
                    onClick={handleConnectPhantom}
                    disabled={!WalletService.isPhantomInstalled()}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '12px',
                      padding: '16px', background: 'rgba(153, 102, 255, 0.1)',
                      border: '1px solid rgba(153, 102, 255, 0.3)', borderRadius: '12px',
                      cursor: WalletService.isPhantomInstalled() ? 'pointer' : 'not-allowed',
                      opacity: WalletService.isPhantomInstalled() ? 1 : 0.5
                    }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>👻</span>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontWeight: 600, color: '#AB9FF9' }}>Phantom</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        {WalletService.isPhantomInstalled() ? 'Pay with Solana' : 'Not installed'}
                      </div>
                    </div>
                    {WalletService.isPhantomInstalled() && <Check size={18} style={{ marginLeft: 'auto', color: '#AB9FF9' }} />}
                  </button>

                  {/* Manual Input */}
                  <div style={{
                    padding: '16px', background: 'var(--bg-card)',
                    borderRadius: '12px', border: '1px solid var(--bg-border)'
                  }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: '8px' }}>
                      Or enter wallet address manually
                    </div>
                    <input
                      type="text"
                      placeholder="Enter Solana or Ethereum address"
                      id="manualWallet"
                      style={{
                        width: '100%', padding: '12px', background: 'var(--bg-tertiary)',
                        border: '1px solid var(--bg-border)', borderRadius: '8px',
                        color: 'var(--text-primary)', fontSize: '0.85rem',
                        fontFamily: 'var(--font-mono)'
                      }}
                    />
                    <button
                      onClick={() => handleManualWallet(document.getElementById('manualWallet').value)}
                      className="btn btn-secondary"
                      style={{ width: '100%', marginTop: '8px' }}
                    >
                      <Link size={14} />
                      Use Address
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Pay Button */}
            <button
              onClick={handlePayment}
              disabled={processing || !connectedWallet}
              className="btn btn-primary btn-lg"
              style={{ width: '100%', fontSize: '1rem' }}
            >
              {processing ? (
                <>
                  <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard size={18} />
                  Pay {selectedPlan.priceSOL} SOL / {(selectedPlan.priceUSD / 2000).toFixed(4)} ETH
                </>
              )}
            </button>

            {/* Demo Notice */}
            <div style={{
              marginTop: '16px', padding: '12px',
              background: 'rgba(255, 107, 53, 0.1)', borderRadius: '8px',
              display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              <AlertCircle size={16} style={{ color: 'var(--accent-orange)' }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--accent-orange)' }}>
                Demo Mode: Payment will be auto-verified. In production, wallet would send real tokens.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Success Step */}
      {paymentStep === 'success' && (
        <div style={{ textAlign: 'center', padding: '40px 20px' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'rgba(0, 255, 136, 0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px'
          }}>
            <Check size={40} style={{ color: 'var(--accent-green)' }} />
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px' }}>
            Payment Successful!
          </h3>

          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Your storage upgraded to <strong>{selectedPlan?.name}</strong>
            <br />
            {formatBytes(selectedPlan?.storage)} now available
          </p>

          <div style={{ padding: '16px', background: 'var(--bg-tertiary)', borderRadius: '12px', marginBottom: '24px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: '8px' }}>Transaction Hash</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-cyan)', wordBreak: 'break-all' }}>
              {paymentData?.txHash}
            </div>
            <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {getWalletIcon()} {walletType?.toUpperCase()}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {paymentData?.amountSOL} SOL
              </span>
            </div>
          </div>

          <button onClick={onClose} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            <RefreshCw size={18} />
            Start Using Your Storage
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

export default StorageUpgrade