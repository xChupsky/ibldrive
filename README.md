# IBLDrive - Secure Blockchain Cloud Storage

<p align="center">
  <img src="frontend/public/favicon.svg" alt="IBLDrive Logo" width="80" height="80" />
</p>

<p align="center">
  <strong>Next-Generation Secure Cloud Storage Powered by Blockchain</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Ethereum-Solidity-2.0.0?style=flat-square&logo=solidity" alt="Solidity">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs" alt="Node.js">
  <img src="https://img.shields.io/badge/AES-256-Encryption-00E5FF?style=flat-square" alt="AES-256">
</p>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Security Features](#security-features)
- [Smart Contract](#smart-contract)
- [API Documentation](#api-documentation)
- [Demo](#demo)
- [License](#license)

---

## Overview

**IBLDrive** adalah aplikasi secure cloud storage yang menggunakan teknologi blockchain untuk integritas data dan enkripsi AES-256 untuk keamanan. File dipecah menjadi shards (fragmentasi), dienkripsi, dan disimpan secara distributed dengan metadata tersimpan di blockchain.

---

## Features

### Core Features

- **AES-256 Encryption** - Military-grade file encryption
- **File Sharding** - Reed-Solomon erasure coding (4+4)
- **Blockchain Verification** - SHA-256 hash chain integrity
- **Distributed Storage** - IPFS-style shard distribution
- **Real-time Monitoring** - 24/7 threat detection
- **Recovery System** - 15-word recovery phrase

### Security Features

| Feature | Description |
|---------|-------------|
| Hash Chain | Tamper-proof file integrity |
| Digital Signature | Non-repudiation |
| Key Rotation | Automated key management |
| Access Logging | Complete audit trail |
| Zero-Knowledge | Data remains encrypted on-chain |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        IBLDrive Architecture                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────┐         ┌──────────────┐         ┌─────────┐│
│   │   Frontend   │◄────────►│   Backend    │◄────────►│Blockchain││
│   │   (React)    │         │  (Express)   │         │(Ethereum)││
│   └──────────────┘         └──────────────┘         └─────────┘│
│         │                        │                        │      │
│         │                        │                        │      │
│         ▼                        ▼                        ▼      │
│   ┌──────────────┐         ┌──────────────┐         ┌─────────┐│
│   │   UI/UX      │         │  Encryption  │         │ Smart   ││
│   │   Design     │         │   Service    │         │ Contract││
│   └──────────────┘         └──────────────┘         └─────────┘│
│                                   │                        │      │
│                                   ▼                        ▼      │
│                            ┌──────────────┐         ┌─────────┐│
│                            │ File Shards  │         │  IPFS   ││
│                            │  Generator   │         │ Storage ││
│                            └──────────────┘         └─────────┘│
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow

```
User Upload File
       │
       ▼
┌─────────────┐
│   SHA-256   │ ─── Generate Hash
│    Hash     │
└─────────────┘
       │
       ▼
┌─────────────┐
│  AES-256    │ ─── Encrypt File
│  Encryption │
└─────────────┘
       │
       ▼
┌─────────────┐
│  Reed-      │ ─── Create 8 Shards
│  Solomon    │     (4 data + 4 parity)
└─────────────┘
       │
       ▼
┌─────────────┐
│  Distribute │ ─── Store on Nodes
│   Shards    │
└─────────────┘
       │
       ▼
┌─────────────┐
│  On-Chain   │ ─── Store Metadata
│   Metadata  │
└─────────────┘
```

---

## Tech Stack

### Frontend
- **React 18** - UI Library
- **Vite** - Build Tool
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Ethers.js** - Blockchain Interaction
- **Custom CSS** - Styling (Obsidian Vault Theme)

### Backend
- **Node.js** - Runtime
- **Express** - Web Framework
- **Multer** - File Upload
- **Crypto-js** - AES Encryption
- **UUID** - Unique Identifiers

### Blockchain
- **Solidity** - Smart Contract
- **Web3.js** - Blockchain SDK
- **Ethereum** - Platform

---

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Steps

1. **Clone the repository**
```bash
cd "C:\Users\iky\PROJECT BLOCKCHAIN\IBLDrive"
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

4. **Start Backend Server**
```bash
cd backend
npm start
# Server runs on http://localhost:5000
```

5. **Start Frontend Development**
```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

---

## Usage

### Dashboard

Navigate to `http://localhost:3000` to access:

- **Stats Overview** - Total files, encryption status, network info
- **Upload Zone** - Drag & drop files for secure upload
- **File Manager** - View, download, and manage files
- **Storage Ring** - Visual storage usage indicator

### Upload Flow

1. Drag file to upload zone or click to select
2. System automatically:
   - Encrypts with AES-256
   - Creates 8 shards (4 data + 4 parity)
   - Generates SHA-256 hash
   - Stores metadata on blockchain
3. Download progress shows real-time status

### Security Center

Access via sidebar:
- View encryption status
- Reveal recovery phrase (15 words)
- Monitor threat detection
- Check network security

---

## Project Structure

```
IBLDrive/
├── SPEC.md                    # Design specification
├── README.md                   # This file
│
├── frontend/                   # React Frontend
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       └── components/
│           ├── Sidebar.jsx
│           ├── Header.jsx
│           ├── Dashboard.jsx
│           ├── FileManager.jsx
│           ├── UploadZone.jsx
│           ├── SecurityCenter.jsx
│           └── BlockchainExplorer.jsx
│
├── backend/                    # Express Backend
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   │   └── files.js
│   ├── services/
│   │   ├── encryption.js
│   │   └── blockchain.js
│   └── uploads/                # Encrypted files storage
│
└── contracts/                  # Solidity Smart Contract
    ├── IBLDrive.sol
    └── compile.js
```

---

## Security Features

### 1. AES-256 Encryption
```javascript
// Every file is encrypted before storage
const encrypted = CryptoJS.AES.encrypt(data, key)
```

### 2. Reed-Solomon Sharding
```
File → 8 Shards (4 data + 4 parity)
       Can recover with any 4 shards
```

### 3. Hash Chain
```
Block N: hash(Block N + hash(Block N-1))
         Creates tamper-proof chain
```

### 4. Recovery System
```
15-word phrase → Derive master key
                → Recover all files
```

---

## Smart Contract

### Contract Features

- **File Metadata Storage** - Immutable file records
- **Shard Management** - Track distributed shards
- **Access Control** - Owner-only modifications
- **Event Logging** - Transparent on-chain activity

### Key Functions

```solidity
// Upload file metadata
uploadFile(string name, bytes32 hash, uint256 size, uint8 shards, string ipfsHash)

// Register shards
registerShards(uint256 fileId, bytes32[] shardHashes)

// Verify file integrity
verifyFile(uint256 fileId, bytes32 hash) → bool

// Delete file
deleteFile(uint256 fileId)
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/files/upload` | Upload encrypted file |
| GET | `/files` | List all files |
| GET | `/files/:id` | Get file details |
| DELETE | `/files/:id` | Delete file |
| GET | `/blockchain/status` | Blockchain status |
| GET | `/stats` | Dashboard statistics |

### Example Response

```json
{
  "files": [
    {
      "id": "uuid",
      "name": "document.pdf",
      "size": "2.4 MB",
      "hash": "0x7f3a9b...",
      "shards": 8,
      "status": "verified"
    }
  ],
  "total": 6
}
```

---

## Demo

### Demo Data

The application comes with pre-loaded demo files:

| File | Size | Type | Status |
|------|------|------|--------|
| Financial_Report_Q1_2026.pdf | 2.4 MB | PDF | Encrypted, Verified |
| Contract_Agreement_v2.docx | 856 KB | DOC | Encrypted, Verified |
| Product_Launch_Video.mp4 | 124.5 MB | Video | Encrypted, Verified |
| Architecture_Diagram.png | 3.2 MB | Image | Encrypted, Verified |
| Employee_Handbook.pdf | 1.8 MB | PDF | Encrypted, Verified |
| Database_Schema.sql | 234 KB | SQL | Encrypted, Verified |

### Simulated Blockchain

- Block Height: 18,492,731
- Network Peers: 8
- Avg Block Time: 24ms
- Transaction History: Real-time updates

---

## Screenshots

### Dashboard
Dark "Obsidian Vault" theme with:
- Stats cards with glow effects
- Interactive upload zone
- Storage ring visualization
- Recent files grid

### Security Center
- Encryption status panel
- Recovery phrase reveal
- Threat detection monitor
- Network security overview

### Blockchain Explorer
- Transaction history
- Block information
- Network node visualization
- Activity timeline

---

## Performance

| Metric | Value |
|--------|-------|
| Upload Speed | ~2s per file |
| Encryption | AES-256 (instant) |
| Shard Creation | <100ms |
| Blockchain Tx | ~100ms |
| Total Files | Unlimited |
| Max File Size | 500 MB |

---

## License

MIT License - See LICENSE file for details

---

## Credits

- **Design**: Obsidian Vault Theme (custom dark theme)
- **Icons**: Lucide React
- **Fonts**: Orbitron, Rajdhani, JetBrains Mono
- **Encryption**: CryptoJS (AES-256)
- **Blockchain**: Ethereum + Solidity

---

<p align="center">
  <strong>IBLDrive</strong> - Secure. Encrypted. Decentralized.
</p>

<p align="center">
  Built for Data Security & Blockchain Course
</p>