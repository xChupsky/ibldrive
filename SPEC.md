# IBLDrive - Secure Blockchain Cloud Storage

## Project Overview

**IBLDrive** adalah aplikasi secure cloud storage yang menggunakan blockchain untuk integritas data dan encryption untuk keamanan. File dipecah menjadi shards, dienkripsi, dan disimpan secara distributed dengan metadata tersimpan di blockchain.

---

## Design Language

### Aesthetic Direction: "Obsidian Vault"
Dark, premium, sophisticated - like a high-security vault interface. Deep blacks and charcoals with electric cyan accents suggesting encrypted data streams.

### Color Palette
```
Primary Background    : #0A0A0F (deep obsidian black)
Secondary Background  : #12121A (dark charcoal)
Tertiary Background   : #1A1A24 (elevated surface)
Card Surface          : #1E1E2A (glass panels)
Border Accent         : #2A2A3A (subtle dividers)

Primary Accent        : #00E5FF (electric cyan - data/encryption)
Secondary Accent      : #7B61FF (violet pulse - blockchain)
Tertiary Accent       : #00FF88 (matrix green - success/verified)
Warning Accent        : #FF6B35 (ember orange - alerts)

Text Primary          : #FFFFFF (pure white)
Text Secondary        : #A0A0B0 (muted silver)
Text Tertiary         : #606070 (ghost text)
```

### Typography
```
Display/Headlines: "Orbitron" - futuristic, tech feel
Body/UI Text      : "Rajdhani" - clean, readable, slightly sci-fi
Code/Data         : "JetBrains Mono" - monospace for hashes/addresses
```

### Motion Philosophy
- Subtle glow pulses on interactive elements suggesting active encryption
- Smooth slide-in animations for panels (200ms ease-out)
- Hover states with scale transform and glow intensification
- Loading states with pulsing data streams

---

## Tech Stack

### Frontend
- React 18 + Vite
- React Router DOM
- Framer Motion (animations)
- Web3.js / ethers.js (blockchain interaction)
- Custom CSS (no Tailwind)

### Backend
- Node.js + Express
- Multer (file upload)
- Crypto-js (AES-256 encryption)
- Reed-Solomon (sharding - using gf-util)
- Web3.js (blockchain communication)

### Blockchain
- Ethereum-compatible (Simulated Local Blockchain)
- Smart Contract: IBLDrive.sol

---

## Feature Modules

### 1. Dashboard
- File overview with stats
- Recent uploads grid
- Storage usage visualization
- Quick upload zone

### 2. File Upload
- Drag & drop zone
- Real-time encryption visualization
- Shard distribution display
- Progress tracking

### 3. File Manager
- Grid/List view toggle
- File metadata display
- Download/Share/Delete actions
- Encryption status badges

### 4. Security Center
- Encryption key management
- Recovery phrase display
- Verification status
- Audit log viewer

### 5. Blockchain Explorer
- Transaction history
- Block information
- Smart contract status
- Network stats

---

## Component Inventory

### Navigation
- Sidebar with icon+label nav items
- Active state with cyan glow
- Hover with scale and glow

### Cards
- Glass-morphism effect
- Subtle border glow on hover
- Content padding with shadow

### Buttons
- Primary: Cyan gradient with glow
- Secondary: Ghost with border
- Icon buttons with circular hover effect

### File Items
- File icon based on extension
- Encryption badge overlay
- Action menu on hover
- Selection checkbox

### Modals
- Backdrop blur effect
- Slide-up animation
- Glass panel with border glow

### Charts
- Circular progress for storage
- Animated bars for stats
- Glow effect on data points

---

## File Structure

```
IBLDrive/
├── SPEC.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FileManager.jsx
│   │   │   ├── UploadZone.jsx
│   │   │   ├── SecurityCenter.jsx
│   │   │   ├── BlockchainExplorer.jsx
│   │   │   ├── FileCard.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Loading.jsx
│   │   └── assets/
│   └── public/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   │   └── files.js
│   ├── services/
│   │   ├── encryption.js
│   │   └── blockchain.js
│   └── uploads/
├── contracts/
│   ├── IBLDrive.sol
│   └── compile.js
└── README.md
```

---

## API Endpoints

```
POST   /api/files/upload     - Upload file with encryption
GET    /api/files            - List all files
GET    /api/files/:id        - Get file details
GET    /api/files/:id/download - Download file
DELETE /api/files/:id        - Delete file

GET    /api/blockchain/status - Get blockchain status
GET    /api/blockchain/tx/:hash - Get transaction details

GET    /api/stats            - Get dashboard statistics
```

---

## Security Features

1. **AES-256 Encryption**: All files encrypted before storage
2. **File Sharding**: Reed-Solomon erasure coding (4+4)
3. **Hash Verification**: SHA-256 hash chain
4. **On-chain Metadata**: File info stored immutably
5. **Recovery Keys**: Multi-key recovery system

---

## Design Principles

1. **No Inter/Roboto** - Use Orbitron, Rajdhani, JetBrains Mono
2. **No purple-on-white gradients** - Dark theme with cyan/violet accents
3. **No generic layouts** - Asymmetric, dynamic grid
4. **Glow effects** - Subtle luminescent highlights
5. **Micro-interactions** - Every element responds to user
6. **Glass-morphism** - Translucent panels with blur
7. **Data visualization** - Charts and stats feel alive

---

*Last Updated: 2026-05-25*