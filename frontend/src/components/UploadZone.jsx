import { useState, useEffect } from 'react'
import { Upload, FileText, Shield, CheckCircle, Loader } from 'lucide-react'

const UploadZone = ({ onUpload, isUploading }) => {
  const [dragover, setDragover] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadStage, setUploadStage] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)

  const stages = [
    { name: 'Encrypting file...', progress: 25 },
    { name: 'Generating shards...', progress: 50 },
    { name: 'Distributing to network...', progress: 75 },
    { name: 'Verifying integrity...', progress: 100 }
  ]

  useEffect(() => {
    if (isUploading && selectedFile) {
      let stageIndex = 0
      const interval = setInterval(() => {
        if (stageIndex < stages.length) {
          setUploadStage(stages[stageIndex].name)
          setUploadProgress(stages[stageIndex].progress)
          stageIndex++
        } else {
          clearInterval(interval)
        }
      }, 500)
      return () => clearInterval(interval)
    }
  }, [isUploading, selectedFile])

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragover(true)
  }

  const handleDragLeave = () => {
    setDragover(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragover(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      setSelectedFile(file)
      onUpload(file)
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      onUpload(file)
    }
  }

  return (
    <div className="animate-fade-in">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Upload Zone */}
        <div
          className={`upload-zone ${dragover ? 'dragover' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{ padding: '48px' }}
        >
          <input
            type="file"
            id="uploadInput"
            style={{ display: 'none' }}
            onChange={handleFileSelect}
          />
          <div className="upload-zone-icon" style={{
            width: '100px',
            height: '100px'
          }}>
            <Upload size={48} />
          </div>
          <div className="upload-zone-title" style={{
            fontSize: '1.5rem',
            marginBottom: '12px'
          }}>
            Secure File Upload
          </div>
          <div className="upload-zone-subtitle">
            Your file will be encrypted with AES-256 and distributed across the blockchain network
          </div>
          <button
            className="btn btn-primary btn-lg"
            style={{ marginTop: '24px' }}
            onClick={() => document.getElementById('uploadInput').click()}
          >
            Select File
          </button>
        </div>

        {/* Upload Progress */}
        {isUploading && selectedFile && (
          <div className="card" style={{ marginTop: '24px' }}>
            <div className="card-header">
              <div className="card-title">
                <Loader size={18} className="animate-spin" style={{
                  animation: 'spin 1s linear infinite'
                }} />
                Uploading
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '24px'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '12px',
                background: 'var(--bg-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <FileText size={28} style={{ color: 'var(--accent-cyan)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600 }}>{selectedFile.name}</div>
                <div style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-tertiary)',
                  marginTop: '4px'
                }}>
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                fontWeight: 700,
                color: 'var(--accent-cyan)'
              }}>
                {uploadProgress}%
              </div>
            </div>

            <div className="progress-bar" style={{ marginBottom: '24px' }}>
              <div
                className="progress-bar-fill"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px',
              background: 'var(--bg-tertiary)',
              borderRadius: '8px'
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(0, 229, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)'
              }}>
                <Shield size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>{uploadStage}</div>
                <div style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-tertiary)',
                  marginTop: '2px'
                }}>
                  Please wait while we secure your file...
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Encryption Process Visualization */}
        <div className="card" style={{ marginTop: '24px' }}>
          <div className="card-header">
            <div className="card-title">
              <Shield size={18} />
              Encryption Process
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{
              padding: '20px',
              background: 'var(--bg-tertiary)',
              borderRadius: '12px',
              border: '1px solid var(--bg-border)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '12px'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(0, 229, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-cyan)'
                }}>
                  <CheckCircle size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>AES-256 Encryption</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                    Military-grade encryption
                  </div>
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6
              }}>
                {`key = crypto.randomBytes(32)
cipher = AES-256-CBC
iv = crypto.randomBytes(16)`}
              </div>
            </div>

            <div style={{
              padding: '20px',
              background: 'var(--bg-tertiary)',
              borderRadius: '12px',
              border: '1px solid var(--bg-border)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '12px'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(123, 97, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-violet)'
                }}>
                  <CheckCircle size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Reed-Solomon Sharding</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                    4+4 erasure coding
                  </div>
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6
              }}>
                {`total_shards = 8
data_shards = 4
parity_shards = 4
threshold = 4`}
              </div>
            </div>

            <div style={{
              padding: '20px',
              background: 'var(--bg-tertiary)',
              borderRadius: '12px',
              border: '1px solid var(--bg-border)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '12px'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(0, 255, 136, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-green)'
                }}>
                  <CheckCircle size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>SHA-256 Hash</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                    Integrity verification
                  </div>
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6
              }}>
                {`hash = SHA256(content)
chain = hash + prev_hash
merkle_root = compute(data)`}
              </div>
            </div>

            <div style={{
              padding: '20px',
              background: 'var(--bg-tertiary)',
              borderRadius: '12px',
              border: '1px solid var(--bg-border)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '12px'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(255, 107, 53, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-orange)'
                }}>
                  <CheckCircle size={18} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Distributed Storage</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                    IPFS + Blockchain
                  </div>
                </div>
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6
              }}>
                {`nodes = ["node1", "node2", ...]
shards[i] -> nodes[i % n]
metadata -> contract`}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default UploadZone