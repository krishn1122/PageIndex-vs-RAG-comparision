import { useState, useEffect } from 'react'
import { documentService } from '../services/documentService'

export const useDocuments = () => {
  const [documents, setDocuments] = useState([])
  const [selectedDoc, setSelectedDoc] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadDocuments = async () => {
    try {
      setLoading(true)
      const docs = await documentService.getDocuments()
      setDocuments(docs)
    } catch (error) {
      console.error('Error loading documents:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDocuments()
  }, [])

  const selectDocument = async (doc) => {
    try {
      const response = await documentService.getDocumentStatus(doc.doc_id)
      setSelectedDoc(response)
    } catch (error) {
      console.error('Error selecting document:', error)
    }
  }

  return {
    documents,
    selectedDoc,
    setSelectedDoc,
    loading,
    loadDocuments,
    selectDocument
  }
}
