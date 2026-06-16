import { useState } from 'react'
import { Lock, Mail, Eye, EyeOff, AlertCircle, Loader2, CheckCircle, User, Shield, Sparkles, Zap } from 'lucide-react'
import { WalletService } from '../services/walletService'

const Login = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [walletConnecting, setWalletConnecting] = useState(false)
  const [walletError, setWalletError] = useState('')
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletInfo, setWalletInfo] = useState(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      if (isRegister) {
        if (!username || username.length < 3) throw new Error('Username must be at least 3 characters')
        if (password.length < 6) throw new Error('Password must be at least 6 characters')
        if (password !== confirmPassword) throw new Error('Passwords do not match')
        const response = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, username }) })
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Registration failed')
        setSuccess('Account created! Please sign in to continue.')
        setIsRegister(false)
        setPassword('')
        setConfirmPassword('')
        setUsername('')
      } else {
        const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Login failed')
        onLogin(data.user)
      }
    } catch (err) { setError(err.message) }
    finally { setLoading(false) }
  }

  const handleWalletConnect = async (walletType) => {
    setWalletConnecting(true)
    setWalletError('')
    setWalletConnected(false)
    try {
      let result = walletType === 'metamask' ? await WalletService.connectMetaMask() : await WalletService.connectPhantom()
      if (result?.success) {
        setWalletConnected(true)
        setWalletInfo({ type: walletType, address: result.address, shortAddress: result.shortAddress })
        onLogin({ id: 'wallet-' + result.address.slice(0, 10), username: result.shortAddress, email: result.address + '@wallet', role: 'user', walletAddress: result.address, walletType, permissions: ['read', 'write', 'delete'], storageUsed: 0, maxStorage: 0, subscription: 'none', mustSubscribe: true })
      }
    } catch (err) { setWalletError(err.message) }
    finally { setWalletConnecting(false) }
  }

  const walletStatus = WalletService.getWalletStatus()

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-tertiary) 100%)',
        padding: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Orbs */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(123, 97, 255, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'float 8s ease-in-out infinite',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '15%',
        right: '10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(32, 118, 118, 0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'float 10s ease-in-out infinite reverse',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(212, 165, 116, 0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        transform: 'translate(-50%, -50%)',
        animation: 'pulse 6s ease-in-out infinite',
        pointerEvents: 'none'
      }} />

      {/* Interactive Cursor Glow */}
      <div
        style={{
          position: 'absolute',
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(123, 97, 255, 0.08) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          transform: 'translate(0, 0)',
          transition: 'left 0.3s ease, top 0.3s ease'
        }}
      />

      {/* Main Card */}
      <div style={{
        width: '100%',
        maxWidth: '480px',
        background: 'rgba(30, 28, 25, 0.9)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--bg-border)',
        borderRadius: '32px',
        padding: '48px',
        boxShadow: 'var(--shadow-xl), 0 0 80px rgba(123, 97, 255, 0.1)',
        position: 'relative',
        zIndex: 1,
        animation: 'scaleIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }}>
        {/* Decorative Corner Elements */}
        <Sparkles size={24} style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          color: 'var(--accent-400)',
          opacity: 0.6,
          animation: 'float 3s ease-in-out infinite'
        }} />
        <Sparkles size={16} style={{
          position: 'absolute',
          bottom: '30px',
          left: '25px',
          color: 'var(--teal-400)',
          opacity: 0.4,
          animation: 'float 4s ease-in-out infinite reverse'
        }} />

        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <img
            src="/logo.png"
            alt="IBLDrive"
            style={{
              width: '100px',
              height: '100px',
              margin: '0 auto 20px',
              display: 'block'
            }}
          />
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            marginBottom: '6px',
            background: 'linear-gradient(135deg, #7B61FF 0%, #6366F1 50%, #00B4D8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>IBLDrive</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {isRegister ? 'Create your secure account' : 'Secure Blockchain Cloud Storage'}
          </p>
        </div>

        {/* Web3 Login Section */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '20px'
          }}>
            <div style={{ flex: 1, height: '1px', background: 'var(--bg-border)' }} />
            <span style={{
              fontSize: '0.75rem',
              color: 'var(--text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              fontWeight: 600
            }}>Web3 Login</span>
            <div style={{ flex: 1, height: '1px', background: 'var(--bg-border)' }} />
          </div>

          {walletError && (
            <div style={{
              background: 'var(--status-error-bg)',
              border: '1px solid var(--status-error)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              animation: 'shake 0.5s ease'
            }}>
              <AlertCircle size={18} style={{ color: 'var(--status-error)', flexShrink: 0 }} />
              <span style={{ color: 'var(--status-error)', fontSize: '0.85rem' }}>{walletError}</span>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button
              onClick={() => handleWalletConnect('metamask')}
              disabled={walletConnecting || !walletStatus.metamask}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '16px',
                background: walletStatus.metamask
                  ? 'linear-gradient(135deg, rgba(255, 165, 0, 0.15) 0%, rgba(255, 165, 0, 0.05) 100%)'
                  : 'var(--bg-tertiary)',
                border: '1px solid',
                borderColor: walletStatus.metamask ? 'rgba(255, 165, 0, 0.3)' : 'var(--bg-border)',
                borderRadius: 'var(--radius-lg)',
                cursor: walletStatus.metamask ? 'pointer' : 'not-allowed',
                opacity: walletStatus.metamask ? 1 : 0.5,
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (walletStatus.metamask) {
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(255, 165, 0, 0.2)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {walletConnecting ? (
                <Loader2 size={22} style={{ color: 'var(--text-secondary)', animation: 'spin 1s linear infinite' }} />
              ) : (
                <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                  <path d="M29.2 2L17.9 9.5L19.6 5.4L29.2 2Z" fill="#E17726"/>
                  <path d="M2.8 2L14.2 9.5L12.4 5.4L2.8 2Z" fill="#E27625"/>
                </svg>
              )}
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>MetaMask</span>
            </button>

            <button
              onClick={() => handleWalletConnect('phantom')}
              disabled={walletConnecting || !walletStatus.phantom}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                padding: '16px',
                background: walletStatus.phantom
                  ? 'linear-gradient(135deg, rgba(106, 82, 255, 0.15) 0%, rgba(106, 82, 255, 0.05) 100%)'
                  : 'var(--bg-tertiary)',
                border: '1px solid',
                borderColor: walletStatus.phantom ? 'rgba(106, 82, 255, 0.3)' : 'var(--bg-border)',
                borderRadius: 'var(--radius-lg)',
                cursor: walletStatus.phantom ? 'pointer' : 'not-allowed',
                opacity: walletStatus.phantom ? 1 : 0.5,
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (walletStatus.phantom) {
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(106, 82, 255, 0.2)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {walletConnecting ? (
                <Loader2 size={22} style={{ color: 'var(--text-secondary)', animation: 'spin 1s linear infinite' }} />
              ) : (
                <svg width="22" height="22" viewBox="0 0 128 128" fill="none">
                  <circle cx="64" cy="64" r="64" fill="#551BF9"/>
                  <path d="M110.584 64.584C106.133 85.04 86.943 100.586 64.5 100.586C42.057 100.586 22.867 85.04 18.416 64.584C22.867 44.128 42.057 28.582 64.5 28.582C86.943 28.582 106.133 44.128 110.584 64.584Z" fill="#794EE1"/>
                </svg>
              )}
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>Phantom</span>
            </button>
          </div>

          {(!walletStatus.metamask || !walletStatus.phantom) && (
            <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textAlign: 'center', marginTop: '12px' }}>
              {!walletStatus.metamask && !walletStatus.phantom
                ? 'No wallet detected.'
                : !walletStatus.metamask
                  ? 'MetaMask not detected.'
                  : 'Phantom not detected.'}
            </p>
          )}

          {walletConnected && walletInfo && (
            <div style={{
              marginTop: '16px',
              padding: '14px',
              background: 'var(--status-success-bg)',
              border: '1px solid rgba(92, 184, 92, 0.2)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              animation: 'bounceIn 0.5s ease'
            }}>
              <CheckCircle size={22} style={{ color: 'var(--status-success)' }} />
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--status-success)' }}>
                  {walletInfo.type === 'metamask' ? 'MetaMask' : 'Phantom'} Connected
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                  {walletInfo.shortAddress}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '28px'
        }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--bg-border)' }} />
          <span style={{
            fontSize: '0.75rem',
            color: 'var(--text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            fontWeight: 600
          }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--bg-border)' }} />
        </div>

        {/* Success Message */}
        {success && (
          <div style={{
            background: 'var(--status-success-bg)',
            border: '1px solid var(--status-success)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            animation: 'bounceIn 0.5s ease'
          }}>
            <CheckCircle size={18} style={{ color: 'var(--status-success)', flexShrink: 0 }} />
            <span style={{ color: 'var(--status-success)', fontSize: '0.9rem' }}>{success}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {error && (
            <div style={{
              background: 'var(--status-error-bg)',
              border: '1px solid var(--status-error)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              animation: 'shake 0.5s ease'
            }}>
              <AlertCircle size={18} style={{ color: 'var(--status-error)', flexShrink: 0 }} />
              <span style={{ color: 'var(--status-error)', fontSize: '0.9rem' }}>{error}</span>
            </div>
          )}

          {isRegister && (
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                fontWeight: 500
              }}>Username</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-tertiary)'
                }} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a username"
                  required
                  minLength={3}
                  className="input"
                  style={{ paddingLeft: '44px' }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '8px',
              fontWeight: 500
            }}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)'
              }} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="input"
                style={{ paddingLeft: '44px' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: isRegister ? '20px' : '28px' }}>
            <label style={{
              display: 'block',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '8px',
              fontWeight: 500
            }}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)'
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isRegister ? 'Create password (min 6 chars)' : 'Enter your password'}
                required
                minLength={isRegister ? 6 : 1}
                className="input"
                style={{ paddingLeft: '44px', paddingRight: '44px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-tertiary)',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'color 0.2s ease'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {isRegister && (
            <div style={{ marginBottom: '28px' }}>
              <label style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                fontWeight: 500
              }}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-tertiary)'
                }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  minLength={6}
                  className="input"
                  style={{ paddingLeft: '44px' }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-lg"
            style={{
              width: '100%',
              padding: '16px',
              fontSize: '1rem'
            }}
          >
            {loading ? (
              <>
                <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                {isRegister ? 'Creating account...' : 'Signing in...'}
              </>
            ) : (
              isRegister ? 'Create Account' : 'Sign In'
            )}
          </button>
        </form>

        {/* Toggle Register/Login */}
        <div style={{ marginTop: '28px', textAlign: 'center' }}>
          <button
            onClick={() => {
              setIsRegister(!isRegister)
              setError('')
              setSuccess('')
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-400)',
              fontSize: '0.9rem',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'all 0.2s ease'
            }}
          >
            {isRegister ? (
              <>
                <span style={{ color: 'var(--text-tertiary)' }}>Already have an account?</span> Sign In
              </>
            ) : (
              <>
                <span style={{ color: 'var(--text-tertiary)' }}>Don't have an account?</span> Sign Up
              </>
            )}
          </button>
        </div>

        {/* Security Info */}
        <div style={{
          marginTop: '28px',
          padding: '16px',
          background: 'linear-gradient(135deg, rgba(32, 118, 118, 0.08) 0%, rgba(32, 118, 118, 0.02) 100%)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(32, 118, 118, 0.15)',
          display: 'flex',
          alignItems: 'center',
          gap: '14px'
        }}>
          <Shield size={20} style={{ color: 'var(--teal-400)', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              <Zap size={12} style={{ marginRight: '6px', color: 'var(--accent-400)' }} />
              Secure Login
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '2px' }}>
              AES-256 encryption protects your data
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounceIn {
          0% { transform: scale(0.9); opacity: 0; }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `}</style>
    </div>
  )
}

export default Login
