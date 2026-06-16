# IBLDrive - Secure Blockchain Cloud Storage

<p align="center">
  <img src="frontend/public/favicon.svg" alt="IBLDrive Logo" width="80" height="80" />
</p>

<p align="center">
  <strong>Secure Cloud Storage Powered by Blockchain Technology</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs" alt="Node.js">
  <img src="https://img.shields.io/badge/AES-256-Encryption-00B4D8?style=flat-square" alt="AES-256">
  <img src="https://img.shields.io/badge/Solidity-Smart_Contract-2.0.0?style=flat-square&logo=solidity" alt="Solidity">
</p>

---

## Overview

**IBLDrive** is a secure cloud storage platform that combines blockchain technology with military-grade encryption. Your files are protected with AES-256 encryption, sharded for redundancy, and verified on the blockchain.

---

## Features

### Core Features
- **AES-256 Encryption** - Military-grade file encryption
- **File Sharding** - Reed-Solomon erasure coding (4+4) for data redundancy
- **Blockchain Verification** - SHA-256 hash chain for integrity
- **User Management** - Role-based access control (Admin, Manager, User)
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

## Quick Demo

This application includes demo accounts for testing:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@ibldrive.io | admin123 |
| User | john@example.com | user123 |
| Manager | bob@example.com | manager123 |

Simply click on any demo account to auto-fill credentials, then click Sign In.

---

## Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Frontend Setup (For Demo)

```bash
cd frontend
npm install
npm run dev
```

The app will start at `http://localhost:3000`

### Backend Setup (Optional - for full functionality)

```bash
cd backend
npm install
npm start
```

The API will start at `http://localhost:5000`

---

## Deployment to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/ibldrive)

### Option 2: Manual Deploy

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production:
```bash
vercel --prod
```

---

## Tech Stack

### Frontend
- **React 18** - UI Library
- **Vite** - Build Tool
- **Framer Motion** - Animations (optional)
- **Lucide React** - Icons
- **Custom CSS** - Professional dark theme

### Backend
- **Node.js** - Runtime
- **Express** - Web Framework
- **CryptoJS** - AES Encryption

### Blockchain
- **Solidity** - Smart Contract
- **Ethereum** - Platform (Simulated)

---

## Project Structure

```
IBLDrive/
├── frontend/                  # React Frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── services/          # Mock data services
│   │   ├── App.jsx           # Main app component
│   │   └── index.css         # Global styles
│   ├── public/               # Static assets
│   └── package.json
├── backend/                   # Express Backend (Optional)
├── contracts/                  # Solidity Smart Contract
├── vercel.json               # Vercel configuration
└── README.md
```

---

## Smart Contract

The IBLDrive smart contract provides:
- **File Metadata Storage** - Immutable file records
- **Shard Management** - Track distributed shards
- **Access Control** - Owner-only modifications
- **Event Logging** - Transparent on-chain activity

---

## Demo Data

The application comes with pre-loaded demo files:

| File | Size | Type | Status |
|------|------|------|--------|
| Financial_Report_Q1_2026.pdf | 2.4 MB | PDF | Encrypted, Verified |
| Contract_Agreement_v2.docx | 856 KB | DOC | Encrypted, Verified |
| Product_Launch_Video.mp4 | 124.5 MB | Video | Encrypted, Verified |
| Architecture_Diagram.png | 3.2 MB | Image | Encrypted, Verified |
| Employee_Handbook.pdf | 1.8 MB | PDF | Encrypted, Verified |
| Database_Schema.sql | 234 KB | SQL | Encrypted, Verified |

---

## Screenshots

### Login Page
Clean, professional login interface with demo account quick-fill.

### Dashboard
Overview of your files with storage usage, recent uploads, and security status.

### File Manager
Grid and list view for managing your encrypted files.

### Security Center
Encryption status, recovery phrase management, and threat detection.

### Blockchain Explorer
Transaction history, block information, and network stats.

---

## License

MIT License - See LICENSE file for details

---

<p align="center">
  <strong>IBLDrive</strong> - Secure. Encrypted. Decentralized.
</p>

<p align="center">
  Built for Final Project Demo
</p>