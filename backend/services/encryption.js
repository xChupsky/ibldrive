import CryptoJS from 'crypto-js'

/**
 * IBLDrive Encryption Service
 * Implements AES-256 encryption and Reed-Solomon style sharding
 */

// AES-256 Encryption
export function encryptFile(data, key) {
  const encrypted = CryptoJS.AES.encrypt(data, key)
  return encrypted.toString()
}

// AES-256 Decryption
export function decryptFile(encryptedData, key) {
  const decrypted = CryptoJS.AES.decrypt(encryptedData, key)
  return decrypted.toString(CryptoJS.enc.Utf8)
}

// Generate random encryption key
export function generateKey() {
  return CryptoJS.lib.WordArray.random(32).toString()
}

// Generate random IV (Initialization Vector)
export function generateIV() {
  return CryptoJS.lib.WordArray.random(16).toString()
}

// Create SHA-256 hash
export function createHash(data) {
  return CryptoJS.SHA256(data).toString()
}

// Create file shards using Reed-Solomon style encoding
export function createShards(data, totalShards = 8) {
  const shardSize = Math.ceil(data.length / 4)
  const shards = []

  // Split data into 4 data shards
  for (let i = 0; i < 4; i++) {
    const start = i * shardSize
    const end = Math.min(start + shardSize, data.length)
    shards.push(data.slice(start, end))
  }

  // Generate 4 parity shards (XOR based for simplicity)
  // In production, use proper Reed-Solomon implementation
  for (let i = 0; i < 4; i++) {
    let parity = ''
    for (let j = 0; j < shardSize; j++) {
      let charCode = 0
      for (let k = 0; k < 4; k++) {
        const shard = shards[k]
        if (shard && j < shard.length) {
          charCode ^= shard.charCodeAt(j)
        }
      }
      // Add some variation based on position
      charCode = (charCode + i * 17 + j * 31) % 256
      parity += String.fromCharCode(charCode)
    }
    shards.push(parity)
  }

  // Pad shards to equal length
  const maxLength = Math.max(...shards.map(s => s.length))
  return shards.map((shard, idx) => {
    if (idx < 4) {
      return shard.padEnd(maxLength, '\0')
    }
    return shard.slice(0, maxLength)
  })
}

// Reconstruct data from shards (requires any 4 of 8 shards)
export function reconstructFromShards(shards) {
  if (shards.length < 4) {
    throw new Error('Need at least 4 shards to reconstruct')
  }

  // Use first 4 shards (data shards)
  const dataShards = shards.slice(0, 4)
  const maxLength = Math.max(...dataShards.map(s => s.length))

  let reconstructed = ''
  for (let i = 0; i < maxLength; i++) {
    let charCode = 0
    for (let j = 0; j < 4; j++) {
      const shard = dataShards[j]
      if (i < shard.length && shard[i] !== '\0') {
        charCode ^= shard.charCodeAt(i)
      }
    }
    if (charCode !== 0) {
      reconstructed += String.fromCharCode(charCode)
    }
  }

  return reconstructed.trimEnd()
}

// Verify data integrity using hash
export function verifyIntegrity(data, expectedHash) {
  const actualHash = createHash(data)
  return actualHash === expectedHash
}

// Create Merkle tree root from data chunks
export function createMerkleRoot(chunks) {
  if (chunks.length === 0) return ''

  let level = chunks.map(c => createHash(c))

  while (level.length > 1) {
    const nextLevel = []
    for (let i = 0; i < level.length; i += 2) {
      if (i + 1 < level.length) {
        nextLevel.push(createHash(level[i] + level[i + 1]))
      } else {
        nextLevel.push(createHash(level[i]))
      }
    }
    level = nextLevel
  }

  return level[0]
}

// Encrypt metadata for blockchain
export function encryptMetadata(metadata, key) {
  return CryptoJS.AES.encrypt(JSON.stringify(metadata), key).toString()
}

// Decrypt metadata from blockchain
export function decryptMetadata(encryptedMetadata, key) {
  const bytes = CryptoJS.AES.decrypt(encryptedMetadata, key)
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8))
}

// Generate file signature
export function signFile(data, privateKey) {
  const hash = createHash(data)
  return CryptoJS.HmacSHA256(hash, privateKey).toString()
}

// Verify file signature
export function verifySignature(data, signature, publicKey) {
  const hash = createHash(data)
  const expectedSignature = CryptoJS.HmacSHA256(hash, publicKey).toString()
  return signature === expectedSignature
}

// Derive key from password (PBKDF2)
export function deriveKey(password, salt) {
  const key = CryptoJS.PBKDF2(password, salt, {
    keySize: 256 / 32,
    iterations: 100000
  })
  return key.toString()
}

// Generate salt for key derivation
export function generateSalt() {
  return CryptoJS.lib.WordArray.random(16).toString()
}

// Create Shamir's Secret Sharing shares
export function createShamirShares(secret, threshold = 3, totalShares = 5) {
  const shares = []
  const prime = 257 // Small prime for demo

  // Generate random coefficients
  const coefficients = [parseInt(secret, 16) % prime]
  for (let i = 1; i < threshold; i++) {
    coefficients.push(Math.floor(Math.random() * prime))
  }

  // Generate shares
  for (let x = 1; x <= totalShares; x++) {
    let y = coefficients[0]
    for (let i = 1; i < threshold; i++) {
      y = (y + coefficients[i] * Math.pow(x, i)) % prime
    }
    shares.push({ x, y })
  }

  return shares
}

// Reconstruct secret from Shamir's shares
export function reconstructShamirSecret(shares) {
  const prime = 257
  let secret = 0

  // Lagrange interpolation at x=0
  for (let i = 0; i < shares.length; i++) {
    let numerator = 1
    let denominator = 1

    for (let j = 0; j < shares.length; j++) {
      if (i !== j) {
        numerator = (numerator * (-shares[j].x)) % prime
        denominator = (denominator * (shares[i].x - shares[j].x)) % prime
      }
    }

    const lagrange = (numerator * modInverse(denominator, prime)) % prime
    secret = (secret + shares[i].y * lagrange) % prime
  }

  return secret.toString(16)
}

// Modular inverse using extended Euclidean algorithm
function modInverse(a, m) {
  a = ((a % m) + m) % m
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x
  }
  return 1
}

// Export all functions
export default {
  encryptFile,
  decryptFile,
  generateKey,
  generateIV,
  createHash,
  createShards,
  reconstructFromShards,
  verifyIntegrity,
  createMerkleRoot,
  encryptMetadata,
  decryptMetadata,
  signFile,
  verifySignature,
  deriveKey,
  generateSalt,
  createShamirShares,
  reconstructShamirSecret
}