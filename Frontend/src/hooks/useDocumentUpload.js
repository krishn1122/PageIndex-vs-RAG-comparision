import { useState } from 'react'
import { documentService } from '../services/documentService'
import { ERROR_MESSAGES } from '../constants/messages'

export const useDocumentUpload = (setSelectedDoc, loadDocuments) => {
  const [uploadFile, setUploadFile] = useState(null)
  const [uploading, setUploading] = useState(false)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/pdf') {
      setUploadFile(file)
    } else {
      alert(ERROR_MESSAGES.INVALID_FILE)
    }
  }

  const handleUpload = async () => {
    if (!uploadFile) return

    setUploading(true)

    try {
      const response = await documentService.uploadDocument(uploadFile)
      setSelectedDoc(response)
      setUploadFile(null)
      loadDocuments()
    } catch (error) {
      console.error('Error uploading file:', error)
      const errorMsg = error.response?.data?.detail || ERROR_MESSAGES.UPLOAD_FAILED
      alert(errorMsg)
    } finally {
      setUploading(false)
    }
  }

  return {
    uploadFile,
    uploading,
    handleFileChange,
    handleUpload
  }
}
