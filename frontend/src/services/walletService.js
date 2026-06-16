// Wallet Integration Service
// Supports MetaMask (Ethereum) and Phantom (Solana)

const hasMetaMask = () => typeof window !== 'undefined' && typeof window.ethereum !== 'undefined'

const hasSolana = () => {
  if (typeof window === 'undefined') return false
  return !!(window?.solana?.isPhantom || window?.phantom?.solana?.isPhantom)
}

const getPhantomProvider = () => {
  if (window?.solana?.isPhantom) return window.solana
  if (window?.phantom?.solana?.isPhantom) return window.phantom.solana
  if (window?.solana) return window.solana
  return null
}

export const WalletService = {
  isMetaMaskInstalled: hasMetaMask,

  connectMetaMask: async () => {
    if (!hasMetaMask()) throw new Error('MetaMask is not installed. Please install it from metamask.io')
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      if (!accounts || accounts.length === 0) throw new Error('No accounts found. Please unlock MetaMask.')
      const address = accounts[0]
      const balanceHex = await window.ethereum.request({ method: 'eth_getBalance', params: [address, 'latest'] }).catch(() => '0x0')
      const balance = (parseInt(balanceHex, 16) / 1e18).toFixed(4) + ' ETH'
      return { success: true, address, shortAddress: address.slice(0, 6) + '...' + address.slice(-4), balance, type: 'metamask' }
    } catch (error) {
      if (error.code === 4001) throw new Error('Connection request rejected. Please approve in MetaMask.')
      throw new Error('MetaMask connection failed: ' + (error.message || String(error)))
    }
  },

  getMetaMaskInfo: async () => {
    if (!hasMetaMask()) return null
    try {
      const accounts = await window.ethereum.request({ method: 'eth_accounts' })
      if (!accounts || accounts.length === 0) return null
      return { address: accounts[0], shortAddress: accounts[0].slice(0, 6) + '...' + accounts[0].slice(-4), type: 'metamask' }
    } catch (error) { return null }
  },

  isPhantomInstalled: hasSolana,

  connectPhantom: async () => {
    return new Promise((resolve, reject) => {
      const phantom = getPhantomProvider()
      if (!phantom) {
        reject(new Error('Phantom is not installed. Please install it from phantom.app'))
        return
      }

      // Check if already connected
      if (phantom.isConnected && phantom.publicKey) {
        const address = phantom.publicKey.toString()
        resolve({ success: true, address, shortAddress: address.slice(0, 4) + '...' + address.slice(-4), type: 'phantom' })
        return
      }

      // Listen for connection
      const timeoutId = setTimeout(() => {
        window.removeEventListener('phantom-connect', handleConnect)
        reject(new Error('Connection timeout. Please try again.'))
      }, 60000)

      const handleConnect = (response) => {
        clearTimeout(timeoutId)
        window.removeEventListener('phantom-connect', handleConnect)
        if (response && response.publicKey) {
          const address = response.publicKey.toString()
          resolve({ success: true, address, shortAddress: address.slice(0, 4) + '...' + address.slice(-4), type: 'phantom' })
        } else {
          reject(new Error('Failed to get Phantom public key'))
        }
      }

      window.addEventListener('phantom-connect', handleConnect)

      // Try to connect
      phantom.connect().catch((error) => {
        clearTimeout(timeoutId)
        window.removeEventListener('phantom-connect', handleConnect)
        const msg = error?.message || String(error)
        if (msg.toLowerCase().includes('rejected') || msg.toLowerCase().includes('denied') || error?.code === 4001) {
          reject(new Error('Connection request rejected. Please approve in Phantom wallet.'))
        } else {
          reject(new Error('Phantom connection failed: ' + msg))
        }
      })
    })
  },

  getPhantomInfo: async () => {
    if (!hasSolana()) return null
    try {
      const phantom = getPhantomProvider()
      if (!phantom?.isConnected || !phantom?.publicKey) return null
      const addr = phantom.publicKey.toString()
      return { address: addr, shortAddress: addr.slice(0, 4) + '...' + addr.slice(-4), type: 'phantom' }
    } catch (error) { return null }
  },

  disconnectPhantom: async () => {
    if (!hasSolana()) return
    try {
      const phantom = getPhantomProvider()
      if (phantom?.disconnect) await phantom.disconnect()
    } catch (error) { console.error('Disconnect failed:', error) }
  },

  getWalletStatus: () => ({ metamask: hasMetaMask(), phantom: hasSolana() }),

  onAccountChange: (callback) => {
    if (hasMetaMask()) {
      window.ethereum.on('accountsChanged', (accounts) => callback(accounts?.length > 0 ? accounts[0] : null))
    }
  },

  onNetworkChange: (callback) => {
    if (hasMetaMask()) {
      window.ethereum.on('chainChanged', (chainId) => callback(parseInt(chainId, 16)))
    }
  },

  formatAddress: (address, length = 6) => {
    if (!address) return ''
    return address.slice(0, length + 2) + '...' + address.slice(-length)
  }
}

if (typeof window !== 'undefined') window.WalletService = WalletService
export default WalletService
