import { FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import './DocumentList.css'

const getStatusIcon = (status) => {
  switch (status) {
    case 'ready':
      return <CheckCircle className="status-icon ready" size={16} />
    case 'processing':
      return <Clock className="status-icon processing" size={16} />
    default:
      return <AlertCircle className="status-icon error" size={16} />
  }
}

export const DocumentList = ({ documents, selectedDoc, onSelectDocument }) => {
  return (
    <div className="documents-section">
      <h2>Documents</h2>
      <div className="documents-list">
        {documents.length === 0 ? (
          <p className="empty-state">No documents uploaded yet</p>
        ) : (
          documents.map((doc) => (
            <div
              key={doc.doc_id}
              className={`document-item ${selectedDoc?.doc_id === doc.doc_id ? 'active' : ''}`}
              onClick={() => onSelectDocument(doc)}
            >
              <FileText size={18} />
              <div className="document-info">
                <span className="document-name">{doc.filename}</span>
                <div className="document-status">
                  {getStatusIcon(doc.status)}
                  <span>{doc.status}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
