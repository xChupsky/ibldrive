// Mock data service for demo without backend
export const mockData = {
  user: {
    id: 'user-1',
    username: 'john_doe',
    email: 'john@example.com',
    role: 'admin',
    permissions: ['read', 'write', 'delete', 'manage_users', 'manage_files', 'view_analytics', 'system_settings'],
    walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f12345',
    solanaWallet: '7nK5VPm9Ah3B2C4D6E8F9G0H1I2J3K4L5M6N7O8P9',
    storageUsed: 512 * 1024 * 1024,
    maxStorage: 2 * 1024 * 1024 * 1024,
    subscription: 'pro',
    paymentHistory: []
  },

  files: [
    { id: '1', name: 'Financial_Report_Q1_2026.pdf', originalSize: 2516582, shards: 8, hash: '0x7f3a9b2c4d5e6f8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5', timestamp: Date.now() - 86400000, status: 'verified' },
    { id: '2', name: 'Contract_Agreement_v2.docx', originalSize: 876544, shards: 8, hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2', timestamp: Date.now() - 172800000, status: 'verified' },
    { id: '3', name: 'Product_Launch_Video.mp4', originalSize: 130547200, shards: 8, hash: '0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8', timestamp: Date.now() - 259200000, status: 'verified' },
    { id: '4', name: 'Architecture_Diagram.png', originalSize: 3355443, shards: 8, hash: '0x5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4', timestamp: Date.now() - 345600000, status: 'verified' },
    { id: '5', name: 'Employee_Handbook.pdf', originalSize: 1887436, shards: 8, hash: '0x2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3', timestamp: Date.now() - 432000000, status: 'verified' },
    { id: '6', name: 'Database_Schema.sql', originalSize: 239616, shards: 8, hash: '0x8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8', timestamp: Date.now() - 518400000, status: 'verified' }
  ],

  users: [
    { id: 'admin-1', username: 'admin', email: 'admin@ibldrive.io', role: 'admin', status: 'active', storageUsed: 0, maxStorage: 10 * 1024 * 1024 * 1024, subscription: 'admin' },
    { id: 'user-1', username: 'john_doe', email: 'john@example.com', role: 'user', status: 'active', storageUsed: 512 * 1024 * 1024, maxStorage: 2 * 1024 * 1024 * 1024, subscription: 'free' },
    { id: 'user-2', username: 'jane_smith', email: 'jane@example.com', role: 'user', status: 'active', storageUsed: 256 * 1024 * 1024, maxStorage: 1 * 1024 * 1024 * 1024, subscription: 'free' },
    { id: 'user-3', username: 'bob_manager', email: 'bob@example.com', role: 'manager', status: 'active', storageUsed: 1024 * 1024 * 1024, maxStorage: 5 * 1024 * 1024 * 1024, subscription: 'pro' }
  ],

  blockchain: {
    blockHeight: 18492731,
    networkPeers: 8,
    avgBlockTime: '24ms',
    transactions: [
      { id: 'tx1', type: 'upload', fileName: 'Financial_Report_Q1_2026.pdf', hash: '0x7f3a9b2c4d5e6f8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5', gas: '0.0023 ETH', timestamp: Date.now() - 86400000, status: 'confirmed' },
      { id: 'tx2', type: 'verify', fileName: 'Contract_Agreement_v2.docx', hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2', gas: '0.0012 ETH', timestamp: Date.now() - 172800000, status: 'confirmed' },
      { id: 'tx3', type: 'encrypt', fileName: 'Product_Launch_Video.mp4', hash: '0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8', gas: '0.0034 ETH', timestamp: Date.now() - 259200000, status: 'confirmed' }
    ]
  }
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

export function getFileType(filename) {
  const ext = filename.split('.').pop().toLowerCase()
  if (['pdf'].includes(ext)) return 'pdf'
  if (['doc', 'docx', 'txt', 'sql'].includes(ext)) return 'doc'
  if (['png', 'jpg', 'jpeg', 'gif', 'svg'].includes(ext)) return 'img'
  if (['mp4', 'avi', 'mov', 'mkv'].includes(ext)) return 'video'
  return 'doc'
}

export function generateHash() {
  return '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
}