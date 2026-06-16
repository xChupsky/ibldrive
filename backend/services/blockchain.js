import CryptoJS from 'crypto-js'

/**
 * IBLDrive Blockchain Service
 * Simulates blockchain interactions for demo purposes
 */

let blockHeight = 18492731
let transactionPool = []
let confirmedTransactions = []

// Initialize with some mock blocks
const mockBlocks = []
for (let i = 0; i < 5; i++) {
  mockBlocks.push({
    number: blockHeight - i,
    timestamp: Date.now() - i * 15000,
    txCount: Math.floor(Math.random() * 50) + 100,
    gasUsed: Math.floor(Math.random() * 5000000) + 10000000,
    gasLimit: 30000000,
    size: (Math.random() * 0.5 + 1).toFixed(1) + ' MB',
    hash: '0x' + Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join(''),
    parentHash: '0x' + Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('')
  })
}

// Store file metadata on blockchain (simulated)
export async function storeOnBlockchain(fileData) {
  // Generate transaction hash
  const txHash = '0x' + Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('')

  // Create metadata
  const metadata = {
    fileName: fileData.fileName,
    hash: fileData.hash,
    shards: fileData.shards,
    size: fileData.size,
    timestamp: Date.now(),
    blockNumber: blockHeight + 1
  }

  // Simulate transaction delay
  await new Promise(resolve => setTimeout(resolve, 100))

  // Add to transaction pool
  const transaction = {
    hash: txHash,
    type: 'FILE_UPLOAD',
    data: metadata,
    gas: '0.0023 ETH',
    timestamp: Date.now(),
    status: 'confirmed',
    blockNumber: blockHeight + 1
  }

  confirmedTransactions.push(transaction)
  blockHeight++

  return txHash
}

// Get blockchain status
export function getBlockchainStatus() {
  return {
    blockHeight,
    networkPeers: 8,
    avgBlockTime: '24ms',
    pendingTransactions: transactionPool.length,
    confirmedTransactions: confirmedTransactions.length,
    gasPrice: '25 Gwei',
    lastBlockTime: new Date().toISOString(),
    networkHashrate: '450 TH/s',
    difficulty: '12.5 PH',
    uptime: '99.99%'
  }
}

// Get block by number
export function getBlock(blockNumber) {
  return mockBlocks.find(b => b.number === blockNumber) || null
}

// Get transaction by hash
export function getTransaction(txHash) {
  return confirmedTransactions.find(tx => tx.hash === txHash) || null
}

// Verify file hash on blockchain
export async function verifyOnChain(fileHash) {
  // Simulate verification
  await new Promise(resolve => setTimeout(resolve, 50))

  return {
    verified: true,
    fileHash,
    blockNumber: blockHeight,
    timestamp: Date.now()
  }
}

// Get transaction history
export function getTransactionHistory(limit = 20) {
  return confirmedTransactions.slice(0, limit)
}

// Add to network (simulate peer connection)
export function addNetworkPeer(peerId) {
  return {
    peerId,
    status: 'connected',
    lastPing: Date.now()
  }
}

// Get network stats
export function getNetworkStats() {
  return {
    totalPeers: 8,
    activePeers: 8,
    avgLatency: '24ms',
    maxLatency: '150ms',
    minLatency: '8ms',
    peers: [
      { id: 'peer-1', location: 'US-East', latency: '18ms', status: 'connected' },
      { id: 'peer-2', location: 'US-West', latency: '24ms', status: 'connected' },
      { id: 'peer-3', location: 'EU-Central', latency: '32ms', status: 'connected' },
      { id: 'peer-4', location: 'EU-West', latency: '28ms', status: 'connected' },
      { id: 'peer-5', location: 'Asia-Pacific', latency: '45ms', status: 'connected' },
      { id: 'peer-6', location: 'Asia-East', latency: '38ms', status: 'connected' },
      { id: 'peer-7', location: 'South-America', latency: '52ms', status: 'connected' },
      { id: 'peer-8', location: 'Australia', latency: '68ms', status: 'connected' }
    ]
  }
}

// Create smart contract call
export async function callContract(method, args = {}) {
  const txHash = '0x' + Array.from({ length: 64 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('')

  await new Promise(resolve => setTimeout(resolve, 50))

  return {
    success: true,
    txHash,
    method,
    result: {
      ...args,
      blockNumber: blockHeight,
      timestamp: Date.now()
    }
  }
}

// Get contract state
export function getContractState() {
  return {
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f12345',
    balance: '0.0234 ETH',
    storageUsed: '2.4 MB',
    totalFiles: 847,
    totalShards: 6776,
    lastUpdated: Date.now()
  }
}

// Estimate gas for transaction
export function estimateGas(txData) {
  const baseGas = 21000
  const dataGas = txData.data ? txData.data.length * 68 : 0
  const totalGas = baseGas + dataGas

  return {
    gasLimit: Math.ceil(totalGas * 1.2),
    gasUsed: totalGas,
    gasPrice: '25 Gwei',
    totalCost: (totalGas * 25 / 1e9).toFixed(6) + ' ETH'
  }
}

// Export all functions
export default {
  storeOnBlockchain,
  getBlockchainStatus,
  getBlock,
  getTransaction,
  verifyOnChain,
  getTransactionHistory,
  addNetworkPeer,
  getNetworkStats,
  callContract,
  getContractState,
  estimateGas
}