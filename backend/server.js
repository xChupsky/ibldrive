import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'
import CryptoJS from 'crypto-js'
import { createShards } from './services/encryption.js'
import { storeOnBlockchain, getBlockchainStatus } from './services/blockchain.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}-${file.originalname}`
    cb(null, uniqueName)
  }
})

const upload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }
})

// ============ STORAGE UPGRADE PLANS ============

const storagePlans = [
  { id: 'basic', name: 'Basic', storage: 5 * 1024 * 1024 * 1024, priceSOL: 0.5, priceUSD: 50, features: ['5 GB Storage', 'Basic Encryption', 'Email Support'] },
  { id: 'pro', name: 'Pro', storage: 20 * 1024 * 1024 * 1024, priceSOL: 1.5, priceUSD: 150, features: ['20 GB Storage', 'Advanced Encryption', 'Priority Support', 'API Access'] },
  { id: 'enterprise', name: 'Enterprise', storage: 100 * 1024 * 1024 * 1024, priceSOL: 5, priceUSD: 500, features: ['100 GB Storage', 'Enterprise Encryption', '24/7 Support', 'API Access', 'Custom Sharding'] }
]

// Payment transactions (simulated on-chain)
let paymentTransactions = []

// ============ USER MANAGEMENT ============

let users = [
  {
    id: 'admin-1',
    username: 'admin',
    email: 'admin@ibldrive.io',
    password: CryptoJS.SHA256('admin123').toString(),
    role: 'admin',
    permissions: ['read', 'write', 'delete', 'manage_users', 'manage_files', 'view_analytics', 'system_settings'],
    walletAddress: '',
    solanaWallet: '',
    createdAt: Date.now() - 86400000 * 30,
    lastLogin: Date.now(),
    status: 'active',
    storageUsed: 0,
    maxStorage: 10 * 1024 * 1024 * 1024,
    subscription: 'admin',
    paymentHistory: []
  },
  {
    id: 'user-1',
    username: 'john_doe',
    email: 'john@example.com',
    password: CryptoJS.SHA256('user123').toString(),
    role: 'user',
    permissions: ['read', 'write', 'delete'],
    walletAddress: '0x1234...abcd',
    solanaWallet: '7nK5VPm9Ah3B2C4D6E8F...xyz',
    createdAt: Date.now() - 86400000 * 10,
    lastLogin: Date.now() - 86400000,
    status: 'active',
    storageUsed: 512 * 1024 * 1024,
    maxStorage: 2 * 1024 * 1024 * 1024,
    subscription: 'free',
    paymentHistory: []
  },
  {
    id: 'user-2',
    username: 'jane_smith',
    email: 'jane@example.com',
    password: CryptoJS.SHA256('user456').toString(),
    role: 'user',
    permissions: ['read', 'write'],
    walletAddress: '0x5678...efgh',
    solanaWallet: '8mL6KqPr2Dh4Jf6Kl8Nm...abc',
    createdAt: Date.now() - 86400000 * 5,
    lastLogin: Date.now() - 86400000 * 2,
    status: 'active',
    storageUsed: 256 * 1024 * 1024,
    maxStorage: 1 * 1024 * 1024 * 1024,
    subscription: 'free',
    paymentHistory: []
  },
  {
    id: 'user-3',
    username: 'bob_manager',
    email: 'bob@example.com',
    password: CryptoJS.SHA256('manager123').toString(),
    role: 'manager',
    permissions: ['read', 'write', 'delete', 'manage_files', 'view_analytics'],
    walletAddress: '0x9abc...ijkl',
    solanaWallet: '9nM7RmNx4Bh6Kf8Lh0Qm...def',
    createdAt: Date.now() - 86400000 * 15,
    lastLogin: Date.now() - 3600000,
    status: 'active',
    storageUsed: 1024 * 1024 * 1024,
    maxStorage: 5 * 1024 * 1024 * 1024,
    subscription: 'pro',
    paymentHistory: [{ plan: 'pro', amount: 1.5, date: Date.now() - 86400000 * 7, txHash: 'sol_abc123...' }]
  }
]

let currentUser = users[0]

// In-memory file registry
let fileRegistry = []
let transactionHistory = []

// Initialize demo data
const initDemoData = () => {
  fileRegistry = [
    { id: '1', name: 'Financial_Report_Q1_2026.pdf', originalSize: 2516582, shards: 8, hash: '0x7f3a9b2c4d5e6f8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5', timestamp: Date.now() - 86400000, status: 'verified' },
    { id: '2', name: 'Contract_Agreement_v2.docx', originalSize: 876544, shards: 8, hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2', timestamp: Date.now() - 172800000, status: 'verified' },
    { id: '3', name: 'Product_Launch_Video.mp4', originalSize: 130547200, shards: 8, hash: '0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8', timestamp: Date.now() - 259200000, status: 'verified' },
    { id: '4', name: 'Architecture_Diagram.png', originalSize: 3355443, shards: 8, hash: '0x5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e4', timestamp: Date.now() - 345600000, status: 'verified' },
    { id: '5', name: 'Employee_Handbook.pdf', originalSize: 1887436, shards: 8, hash: '0x2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3', timestamp: Date.now() - 432000000, status: 'verified' },
    { id: '6', name: 'Database_Schema.sql', originalSize: 239616, shards: 8, hash: '0x8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8', timestamp: Date.now() - 518400000, status: 'verified' }
  ]

  transactionHistory = [
    { id: 'tx1', type: 'upload', fileName: 'Financial_Report_Q1_2026.pdf', hash: '0x7f3a9b2c4d5e6f8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5', gas: '0.0023 ETH', timestamp: Date.now() - 86400000, status: 'confirmed' },
    { id: 'tx2', type: 'verify', fileName: 'Contract_Agreement_v2.docx', hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2', gas: '0.0012 ETH', timestamp: Date.now() - 172800000, status: 'confirmed' },
    { id: 'tx3', type: 'encrypt', fileName: 'Product_Launch_Video.mp4', hash: '0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8', gas: '0.0034 ETH', timestamp: Date.now() - 259200000, status: 'confirmed' }
  ]
}

initDemoData()

// ============ AUTH ROUTES ============

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body
  const user = users.find(u => u.email === email)

  if (!user) return res.status(401).json({ error: 'User not found' })

  const hashedPassword = CryptoJS.SHA256(password).toString()
  if (user.password !== hashedPassword) return res.status(401).json({ error: 'Invalid password' })

  if (user.status !== 'active') return res.status(403).json({ error: 'Account is deactivated' })

  user.lastLogin = Date.now()
  currentUser = user

  res.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      permissions: user.permissions,
      solanaWallet: user.solanaWallet,
      storageUsed: user.storageUsed,
      maxStorage: user.maxStorage,
      subscription: user.subscription,
      paymentHistory: user.paymentHistory
    }
  })
})

app.get('/api/auth/me', (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  res.json({
    user: {
      id: currentUser.id,
      username: currentUser.username,
      email: currentUser.email,
      role: currentUser.role,
      permissions: currentUser.permissions,
      solanaWallet: currentUser.solanaWallet,
      storageUsed: currentUser.storageUsed,
      maxStorage: currentUser.maxStorage,
      subscription: currentUser.subscription,
      paymentHistory: currentUser.paymentHistory,
      status: currentUser.status
    }
  })
})

app.post('/api/auth/logout', (req, res) => {
  currentUser = null
  res.json({ success: true })
})

// ============ REGISTER ROUTE ============
app.post('/api/auth/register', (req, res) => {
  const { email, password, username } = req.body
  if (!email || !password || !username) return res.status(400).json({ error: 'Email, password, and username are required' })
  if (username.length < 3) return res.status(400).json({ error: 'Username must be at least 3 characters' })
  if (password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' })
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email already registered' })
  if (users.find(u => u.username === username)) return res.status(400).json({ error: 'Username already taken' })
  const newUser = {
    id: 'user-' + uuidv4(), username, email,
    password: CryptoJS.SHA256(password).toString(),
    role: 'user', permissions: ['read', 'write', 'delete'],
    walletAddress: '', solanaWallet: '',
    createdAt: Date.now(), lastLogin: null, status: 'active',
    storageUsed: 0, maxStorage: 0,
    subscription: 'none', mustSubscribe: true, paymentHistory: []
  }
  users.push(newUser)
  res.json({ success: true, message: 'Account created successfully', user: { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role, permissions: newUser.permissions, storageUsed: newUser.storageUsed, maxStorage: newUser.maxStorage, subscription: newUser.subscription, mustSubscribe: true } })
})

// ============ USER CRUD ROUTES ============

app.get('/api/users', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const sanitizedUsers = users.map(u => ({
    id: u.id, username: u.username, email: u.email, role: u.role,
    permissions: u.permissions, solanaWallet: u.solanaWallet, status: u.status,
    storageUsed: u.storageUsed, maxStorage: u.maxStorage, subscription: u.subscription,
    createdAt: u.createdAt, lastLogin: u.lastLogin
  }))

  res.json({ users: sanitizedUsers, total: users.length })
})

app.get('/api/users/:id', (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  const user = users.find(u => u.id === req.params.id)
  if (!user) return res.status(404).json({ error: 'User not found' })

  if (currentUser.role !== 'admin' && currentUser.id !== user.id) {
    return res.status(403).json({ error: 'Access denied' })
  }

  res.json({
    user: {
      id: user.id, username: user.username, email: user.email, role: user.role,
      permissions: user.permissions, solanaWallet: user.solanaWallet, status: user.status,
      storageUsed: user.storageUsed, maxStorage: user.maxStorage, subscription: user.subscription,
      createdAt: user.createdAt, lastLogin: user.lastLogin
    }
  })
})

app.post('/api/users', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const { username, email, password, role, solanaWallet } = req.body

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required' })
  }

  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email already exists' })
  if (users.find(u => u.username === username)) return res.status(400).json({ error: 'Username already exists' })

  const defaultPermissions = {
    user: ['read', 'write'],
    manager: ['read', 'write', 'delete', 'manage_files', 'view_analytics'],
    admin: ['read', 'write', 'delete', 'manage_users', 'manage_files', 'view_analytics', 'system_settings']
  }

  const newUser = {
    id: `user-${uuidv4()}`,
    username, email,
    password: CryptoJS.SHA256(password).toString(),
    role: role || 'user',
    permissions: defaultPermissions[role] || defaultPermissions.user,
    walletAddress: '',
    solanaWallet: solanaWallet || '',
    createdAt: Date.now(),
    lastLogin: null,
    status: 'active',
    storageUsed: 0,
    maxStorage: 2 * 1024 * 1024 * 1024,
    subscription: 'free',
    paymentHistory: []
  }

  users.push(newUser)

  res.json({
    success: true,
    user: { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role, permissions: newUser.permissions, solanaWallet: newUser.solanaWallet, status: newUser.status }
  })
})

app.put('/api/users/:id', (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  const userIndex = users.findIndex(u => u.id === req.params.id)
  if (userIndex === -1) return res.status(404).json({ error: 'User not found' })

  const user = users[userIndex]

  if (currentUser.role !== 'admin') {
    if (currentUser.id !== user.id) return res.status(403).json({ error: 'Access denied' })
    const { solanaWallet } = req.body
    if (solanaWallet !== undefined) users[userIndex].solanaWallet = solanaWallet
    return res.json({ success: true, user: users[userIndex] })
  }

  const { username, email, password, role, permissions, solanaWallet, status, maxStorage } = req.body

  if (username) users[userIndex].username = username
  if (email) users[userIndex].email = email
  if (password) users[userIndex].password = CryptoJS.SHA256(password).toString()
  if (role) users[userIndex].role = role
  if (permissions) users[userIndex].permissions = permissions
  if (solanaWallet !== undefined) users[userIndex].solanaWallet = solanaWallet
  if (status) users[userIndex].status = status
  if (maxStorage) users[userIndex].maxStorage = maxStorage

  res.json({ success: true, user: { id: users[userIndex].id, username: users[userIndex].username, email: users[userIndex].email, role: users[userIndex].role, permissions: users[userIndex].permissions, solanaWallet: users[userIndex].solanaWallet, status: users[userIndex].status, maxStorage: users[userIndex].maxStorage } })
})

app.delete('/api/users/:id', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') return res.status(403).json({ error: 'Access denied. Admin only.' })

  const userIndex = users.findIndex(u => u.id === req.params.id)
  if (userIndex === -1) return res.status(404).json({ error: 'User not found' })
  if (users[userIndex].id === currentUser.id) return res.status(400).json({ error: 'Cannot delete yourself' })

  users.splice(userIndex, 1)
  res.json({ success: true, message: 'User deleted successfully' })
})

app.put('/api/users/:id/permissions', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') return res.status(403).json({ error: 'Access denied. Admin only.' })

  const userIndex = users.findIndex(u => u.id === req.params.id)
  if (userIndex === -1) return res.status(404).json({ error: 'User not found' })

  const { permissions } = req.body
  if (!Array.isArray(permissions)) return res.status(400).json({ error: 'Permissions must be an array' })

  users[userIndex].permissions = permissions
  res.json({ success: true, user: { id: users[userIndex].id, username: users[userIndex].username, permissions: users[userIndex].permissions } })
})

// ============ STORAGE UPGRADE ROUTES ============

// Get all storage plans
app.get('/api/storage/plans', (req, res) => {
  res.json({ plans: storagePlans })
})

// Get user's current storage info
app.get('/api/storage/info', (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  res.json({
    storageUsed: currentUser.storageUsed,
    maxStorage: currentUser.maxStorage,
    subscription: currentUser.subscription,
    usedPercent: Math.round((currentUser.storageUsed / currentUser.maxStorage) * 100)
  })
})

// Create payment for storage upgrade (Solana)
app.post('/api/storage/upgrade', async (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  const { planId, solanaWallet } = req.body

  const plan = storagePlans.find(p => p.id === planId)
  if (!plan) return res.status(400).json({ error: 'Invalid plan' })

  // Generate payment address (simulated)
  const paymentAddress = `Sol_${uuidv4().replace(/-/g, '').slice(0, 32)}`
  const txHash = `sol_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`

  // Create payment transaction
  const paymentTx = {
    id: `pay_${Date.now()}`,
    userId: currentUser.id,
    planId: plan.id,
    planName: plan.name,
    amountSOL: plan.priceSOL,
    amountUSD: plan.priceUSD,
    paymentAddress,
    txHash,
    status: 'pending',
    createdAt: Date.now(),
    expiresAt: Date.now() + 30 * 60 * 1000 // 30 minutes expiry
  }

  paymentTransactions.push(paymentTx)

  res.json({
    success: true,
    payment: {
      id: paymentTx.id,
      plan: plan.name,
      amountSOL: plan.priceSOL,
      amountUSD: plan.priceUSD,
      paymentAddress,
      txHash,
      expiresAt: paymentTx.expiresAt,
      qrCode: `solana:${paymentAddress}?amount=${plan.priceSOL}`
    }
  })
})

// Verify Solana payment (simulated - in real app would check blockchain)
app.post('/api/storage/verify-payment', async (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  const { paymentId } = req.body

  const payment = paymentTransactions.find(p => p.id === paymentId && p.userId === currentUser.id)
  if (!payment) return res.status(404).json({ error: 'Payment not found' })

  if (payment.status === 'completed') {
    return res.json({ success: true, status: 'completed', message: 'Payment already confirmed' })
  }

  // Simulate payment verification (in real app, would verify on Solana blockchain)
  // For demo, we'll auto-confirm after a short delay
  payment.status = 'completed'
  payment.confirmedAt = Date.now()

  // Find plan and upgrade user storage
  const plan = storagePlans.find(p => p.id === payment.planId)
  if (plan) {
    const userIndex = users.findIndex(u => u.id === currentUser.id)
    if (userIndex !== -1) {
      users[userIndex].maxStorage = plan.storage
      users[userIndex].subscription = plan.id
      users[userIndex].paymentHistory.push({
        plan: plan.id,
        amount: plan.priceSOL,
        date: Date.now(),
        txHash: payment.txHash
      })
      currentUser = users[userIndex]
    }
  }

  res.json({
    success: true,
    status: 'completed',
    newStorage: plan.storage,
    newSubscription: plan.id,
    message: 'Payment verified! Storage upgraded successfully.'
  })
})

// Get payment history
app.get('/api/storage/payments', (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  res.json({
    payments: currentUser.paymentHistory,
    pendingPayments: paymentTransactions.filter(p => p.userId === currentUser.id && p.status === 'pending')
  })
})

// Connect/Update Solana Wallet
app.put('/api/wallet/connect', (req, res) => {
  if (!currentUser) return res.status(401).json({ error: 'Not authenticated' })

  const { solanaWallet } = req.body
  if (!solanaWallet) return res.status(400).json({ error: 'Wallet address required' })

  // Validate Solana address format (basic check)
  if (solanaWallet.length < 32 || solanaWallet.length > 44) {
    return res.status(400).json({ error: 'Invalid Solana wallet address' })
  }

  const userIndex = users.findIndex(u => u.id === currentUser.id)
  if (userIndex !== -1) {
    users[userIndex].solanaWallet = solanaWallet
    currentUser = users[userIndex]
  }

  res.json({
    success: true,
    solanaWallet: currentUser.solanaWallet,
    message: 'Solana wallet connected successfully'
  })
})

// ============ ADMIN STATS ============

app.get('/api/admin/stats', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') return res.status(403).json({ error: 'Access denied. Admin only.' })

  res.json({
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    totalStorage: users.reduce((acc, u) => acc + u.storageUsed, 0),
    totalStorageAllocated: users.reduce((acc, u) => acc + u.maxStorage, 0),
    revenueSOL: users.reduce((acc, u) => acc + u.paymentHistory.reduce((a, p) => a + (p.amount || 0), 0), 0),
    roleDistribution: { admin: users.filter(u => u.role === 'admin').length, manager: users.filter(u => u.role === 'manager').length, user: users.filter(u => u.role === 'user').length },
    subscriptionDistribution: {
      free: users.filter(u => u.subscription === 'free').length,
      basic: users.filter(u => u.subscription === 'basic').length,
      pro: users.filter(u => u.subscription === 'pro').length,
      enterprise: users.filter(u => u.subscription === 'enterprise').length
    }
  })
})

// ============ FILE ROUTES ============

app.post('/api/files/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' })

    const { originalname, size } = req.file

    // Check storage limit
    if (currentUser.storageUsed + size > currentUser.maxStorage) {
      fs.unlinkSync(req.file.path)
      return res.status(400).json({
        error: 'Storage limit exceeded',
        storageUsed: currentUser.storageUsed,
        maxStorage: currentUser.maxStorage,
        fileSize: size
      })
    }

    const fileBuffer = fs.readFileSync(req.file.path)
    const encryptionKey = CryptoJS.lib.WordArray.random(32).toString()
    const encryptedData = CryptoJS.AES.encrypt(fileBuffer.toString('base64'), encryptionKey)
    const fileHash = CryptoJS.SHA256(fileBuffer).toString()
    const txHash = await storeOnBlockchain({ fileName: originalname, hash: fileHash, shards: 8, size: fileBuffer.length })

    const newFile = {
      id: uuidv4(), name: originalname, originalSize: size, shards: 8,
      hash: fileHash, txHash, timestamp: Date.now(), status: 'verified', encryptionKey
    }

    fileRegistry.unshift(newFile)

    // Update user storage
    const userIndex = users.findIndex(u => u.id === currentUser.id)
    if (userIndex !== -1) {
      users[userIndex].storageUsed += size
      currentUser = users[userIndex]
    }

    transactionHistory.unshift({ id: `tx-${Date.now()}`, type: 'upload', fileId: newFile.id, fileName: originalname, hash: txHash, gas: '0.0023 ETH', timestamp: Date.now(), status: 'confirmed' })

    fs.unlinkSync(req.file.path)

    res.json({
      success: true,
      file: { id: newFile.id, name: newFile.name, hash: newFile.hash, shards: newFile.shards, size: newFile.originalSize },
      transaction: { hash: txHash, gas: '0.0023 ETH' },
      storage: { used: currentUser.storageUsed, max: currentUser.maxStorage }
    })
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({ error: 'Upload failed' })
  }
})

app.get('/api/files', (req, res) => {
  res.json({ files: fileRegistry.map(f => ({ id: f.id, name: f.name, size: formatFileSize(f.originalSize), shards: f.shards, hash: f.hash, timestamp: f.timestamp, status: f.status })), total: fileRegistry.length })
})

app.get('/api/files/:id', (req, res) => {
  const file = fileRegistry.find(f => f.id === req.params.id)
  if (!file) return res.status(404).json({ error: 'File not found' })
  res.json({ id: file.id, name: file.name, originalSize: file.originalSize, shards: file.shards, hash: file.hash, txHash: file.txHash, timestamp: file.timestamp, status: file.status })
})

app.get('/api/files/:id/download', (req, res) => {
  const file = fileRegistry.find(f => f.id === req.params.id)
  if (!file) return res.status(404).json({ error: 'File not found' })
  res.json({ success: true, file: { name: file.name, hash: file.hash, encryptionKey: file.encryptionKey } })
})

app.delete('/api/files/:id', (req, res) => {
  const fileIndex = fileRegistry.findIndex(f => f.id === req.params.id)
  if (fileIndex === -1) return res.status(404).json({ error: 'File not found' })

  const file = fileRegistry[fileIndex]

  // Update user storage
  const userIndex = users.findIndex(u => u.id === currentUser.id)
  if (userIndex !== -1) {
    users[userIndex].storageUsed = Math.max(0, users[userIndex].storageUsed - file.originalSize)
    currentUser = users[userIndex]
  }

  fileRegistry.splice(fileIndex, 1)
  res.json({ success: true })
})

// ============ BLOCKCHAIN ROUTES ============

app.get('/api/blockchain/status', (req, res) => {
  const status = getBlockchainStatus()
  res.json({ ...status, transactions: transactionHistory.slice(0, 10) })
})

app.get('/api/blockchain/tx/:hash', (req, res) => {
  const tx = transactionHistory.find(t => t.hash === req.params.hash)
  if (!tx) return res.status(404).json({ error: 'Transaction not found' })
  res.json(tx)
})

app.get('/api/stats', (req, res) => {
  const totalSize = fileRegistry.reduce((acc, f) => acc + f.originalSize, 0)
  res.json({
    totalFiles: fileRegistry.length, totalSize,
    encryptedFiles: fileRegistry.filter(f => f.status === 'verified').length,
    verifiedFiles: fileRegistry.filter(f => f.status === 'verified').length,
    transactionsToday: transactionHistory.length,
    networkPeers: 8, blockHeight: 18492731, avgBlockTime: '24ms',
    solanaPriceUSD: 100 // Simulated
  })
})

// ============ HELPER FUNCTIONS ============

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
}

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`
â•”â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•—
â•‘   IBLDrive API - Secure Cloud Storage with Solana        â•‘
â•‘   Server running on http://localhost:${PORT}                 â•‘
â•‘   Storage Upgrade with Solana Payment Enabled!           â•‘
â•šâ•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  `)
})