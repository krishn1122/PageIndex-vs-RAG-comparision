import { Upload, Loader2 } from 'lucide-react'
import './DocumentUpload.css'

export const DocumentUpload = ({ 
  uploadFile, 
  uploading, 
  handleFileChange, 
  handleUpload 
}) => {
  return (
    <div className="upload-section">
      <h2>Upload Document</h2>
      <div className="upload-area">
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          id="file-input"
          className="file-input"
        />
        <label htmlFor="file-input" className="file-label">
          <Upload size={24} />
          <span>{uploadFile ? uploadFile.name : 'Choose PDF file'}</span>
        </label>
        {uploadFile && (
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="upload-btn"
          >
            {uploading ? (
              <>
                <Loader2 className="spin" size={16} />
                Uploading...
              </>
            ) : (
              'Upload'
            )}
          </button>
        )}
      </div>
    </div>
  )
}
