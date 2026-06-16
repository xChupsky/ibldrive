import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'
import CryptoJS from 'crypto-js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// ============ USER MANAGEMENT ============

// In-memory user store (simulated database)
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
    maxStorage: 10 * 1024 * 1024 * 1024 // 10 GB
  },
  {
    id: 'user-1',
    username: 'john_doe',
    email: 'john@example.com',
    password: CryptoJS.SHA256('user123').toString(),
    role: 'user',
    permissions: ['read', 'write', 'delete'],
    walletAddress: '0x1234...abcd',
    solanaWallet: '7nK5...xyz',
    createdAt: Date.now() - 86400000 * 10,
    lastLogin: Date.now() - 86400000,
    status: 'active',
    storageUsed: 512 * 1024 * 1024,
    maxStorage: 2 * 1024 * 1024 * 1024 // 2 GB
  },
  {
    id: 'user-2',
    username: 'jane_smith',
    email: 'jane@example.com',
    password: CryptoJS.SHA256('user456').toString(),
    role: 'user',
    permissions: ['read', 'write'],
    walletAddress: '0x5678...efgh',
    solanaWallet: '8mL6...abc',
    createdAt: Date.now() - 86400000 * 5,
    lastLogin: Date.now() - 86400000 * 2,
    status: 'active',
    storageUsed: 256 * 1024 * 1024,
    maxStorage: 1 * 1024 * 1024 * 1024 // 1 GB
  },
  {
    id: 'user-3',
    username: 'bob_manager',
    email: 'bob@example.com',
    password: CryptoJS.SHA256('manager123').toString(),
    role: 'manager',
    permissions: ['read', 'write', 'delete', 'manage_files', 'view_analytics'],
    walletAddress: '0x9abc...ijkl',
    solanaWallet: '9nM7...def',
    createdAt: Date.now() - 86400000 * 15,
    lastLogin: Date.now() - 3600000,
    status: 'active',
    storageUsed: 1024 * 1024 * 1024,
    maxStorage: 5 * 1024 * 1024 * 1024 // 5 GB
  }
]

// Current logged in user (simulated session)
let currentUser = users[0] // Default to admin

// ============ AUTH ROUTES ============

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body

  const user = users.find(u => u.email === email)
  if (!user) {
    return res.status(401).json({ error: 'User not found' })
  }

  const hashedPassword = CryptoJS.SHA256(password).toString()
  if (user.password !== hashedPassword) {
    return res.status(401).json({ error: 'Invalid password' })
  }

  if (user.status !== 'active') {
    return res.status(403).json({ error: 'Account is deactivated' })
  }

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
      maxStorage: user.maxStorage
    }
  })
})

// Get current user
app.get('/api/auth/me', (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ error: 'Not authenticated' })
  }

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
      status: currentUser.status,
      createdAt: currentUser.createdAt,
      lastLogin: currentUser.lastLogin
    }
  })
})

// Logout
app.post('/api/auth/logout', (req, res) => {
  currentUser = null
  res.json({ success: true })
})

// ============ USER CRUD ROUTES ============

// Get all users (admin only)
app.get('/api/users', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const sanitizedUsers = users.map(u => ({
    id: u.id,
    username: u.username,
    email: u.email,
    role: u.role,
    permissions: u.permissions,
    solanaWallet: u.solanaWallet,
    status: u.status,
    storageUsed: u.storageUsed,
    maxStorage: u.maxStorage,
    createdAt: u.createdAt,
    lastLogin: u.lastLogin
  }))

  res.json({ users: sanitizedUsers, total: users.length })
})

// Get single user
app.get('/api/users/:id', (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ error: 'Not authenticated' })
  }

  const user = users.find(u => u.id === req.params.id)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }

  // Non-admin can only view their own profile
  if (currentUser.role !== 'admin' && currentUser.id !== user.id) {
    return res.status(403).json({ error: 'Access denied' })
  }

  res.json({
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      permissions: user.permissions,
      solanaWallet: user.solanaWallet,
      status: user.status,
      storageUsed: user.storageUsed,
      maxStorage: user.maxStorage,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin
    }
  })
})

// Create new user (admin only)
app.post('/api/users', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const { username, email, password, role, solanaWallet } = req.body

  // Validation
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required' })
  }

  // Check if email already exists
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already exists' })
  }

  // Check if username already exists
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ error: 'Username already exists' })
  }

  const defaultPermissions = {
    user: ['read', 'write'],
    manager: ['read', 'write', 'delete', 'manage_files', 'view_analytics'],
    admin: ['read', 'write', 'delete', 'manage_users', 'manage_files', 'view_analytics', 'system_settings']
  }

  const newUser = {
    id: `user-${uuidv4()}`,
    username,
    email,
    password: CryptoJS.SHA256(password).toString(),
    role: role || 'user',
    permissions: defaultPermissions[role] || defaultPermissions.user,
    walletAddress: '',
    solanaWallet: solanaWallet || '',
    createdAt: Date.now(),
    lastLogin: null,
    status: 'active',
    storageUsed: 0,
    maxStorage: role === 'manager' ? 5 * 1024 * 1024 * 1024 : 2 * 1024 * 1024 * 1024
  }

  users.push(newUser)

  res.json({
    success: true,
    user: {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      role: newUser.role,
      permissions: newUser.permissions,
      solanaWallet: newUser.solanaWallet,
      status: newUser.status,
      createdAt: newUser.createdAt
    }
  })
})

// Update user
app.put('/api/users/:id', (req, res) => {
  if (!currentUser) {
    return res.status(401).json({ error: 'Not authenticated' })
  }

  const userIndex = users.findIndex(u => u.id === req.params.id)
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' })
  }

  const user = users[userIndex]

  // Non-admin can only update their own profile (limited fields)
  if (currentUser.role !== 'admin') {
    if (currentUser.id !== user.id) {
      return res.status(403).json({ error: 'Access denied' })
    }
    // Limited update for non-admin
    const { solanaWallet } = req.body
    if (solanaWallet !== undefined) {
      users[userIndex].solanaWallet = solanaWallet
    }
    return res.json({ success: true, user: users[userIndex] })
  }

  // Admin can update all fields
  const { username, email, password, role, permissions, solanaWallet, status, maxStorage } = req.body

  if (username) users[userIndex].username = username
  if (email) users[userIndex].email = email
  if (password) users[userIndex].password = CryptoJS.SHA256(password).toString()
  if (role) users[userIndex].role = role
  if (permissions) users[userIndex].permissions = permissions
  if (solanaWallet !== undefined) users[userIndex].solanaWallet = solanaWallet
  if (status) users[userIndex].status = status
  if (maxStorage) users[userIndex].maxStorage = maxStorage

  res.json({
    success: true,
    user: {
      id: users[userIndex].id,
      username: users[userIndex].username,
      email: users[userIndex].email,
      role: users[userIndex].role,
      permissions: users[userIndex].permissions,
      solanaWallet: users[userIndex].solanaWallet,
      status: users[userIndex].status,
      maxStorage: users[userIndex].maxStorage
    }
  })
})

// Delete user (admin only)
app.delete('/api/users/:id', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const userIndex = users.findIndex(u => u.id === req.params.id)
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' })
  }

  // Prevent self-deletion
  if (users[userIndex].id === currentUser.id) {
    return res.status(400).json({ error: 'Cannot delete yourself' })
  }

  users.splice(userIndex, 1)

  res.json({ success: true, message: 'User deleted successfully' })
})

// Update user permissions (admin only)
app.put('/api/users/:id/permissions', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const userIndex = users.findIndex(u => u.id === req.params.id)
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' })
  }

  const { permissions } = req.body
  if (!Array.isArray(permissions)) {
    return res.status(400).json({ error: 'Permissions must be an array' })
  }

  users[userIndex].permissions = permissions

  res.json({
    success: true,
    user: {
      id: users[userIndex].id,
      username: users[userIndex].username,
      permissions: users[userIndex].permissions
    }
  })
})

// ============ ADMIN STATS ============

app.get('/api/admin/stats', (req, res) => {
  if (!currentUser || currentUser.role !== 'admin') {
    return res.status(403).json({ error: 'Access denied. Admin only.' })
  }

  const totalUsers = users.length
  const activeUsers = users.filter(u => u.status === 'active').length
  const totalStorage = users.reduce((acc, u) => acc + u.storageUsed, 0)
  const avgStorage = totalStorage / totalUsers

  const roleDistribution = {
    admin: users.filter(u => u.role === 'admin').length,
    manager: users.filter(u => u.role === 'manager').length,
    user: users.filter(u => u.role === 'user').length
  }

  res.json({
    totalUsers,
    activeUsers,
    totalStorage,
    avgStorage,
    roleDistribution
  })
})

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`User Management API running on port ${PORT}`)
})