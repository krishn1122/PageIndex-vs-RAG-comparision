import { useEffect } from 'react'
import { documentService } from '../services/documentService'
import { APP_CONFIG } from '../config/config'

export const useDocumentPolling = (selectedDoc, setSelectedDoc, loadDocuments) => {
  useEffect(() => {
    if (selectedDoc && selectedDoc.status === 'processing') {
      const interval = setInterval(async () => {
        try {
          const response = await documentService.getDocumentStatus(selectedDoc.doc_id)
          if (response.is_ready) {
            setSelectedDoc(response)
            loadDocuments()
            clearInterval(interval)
          }
        } catch (error) {
          console.error('Error checking status:', error)
        }
      }, APP_CONFIG.pollInterval)
      
      return () => clearInterval(interval)
    }
  }, [selectedDoc, setSelectedDoc, loadDocuments])
}
