import axios from 'axios'
import { API_BASE_URL } from '../config/config'

export const documentService = {
  async getDocuments() {
    const response = await axios.get(`${API_BASE_URL}/documents`)
    return response.data.documents
  },

  async getDocumentStatus(docId) {
    const response = await axios.get(`${API_BASE_URL}/status/${docId}`)
    return response.data
  },

  async uploadDocument(file) {
    const formData = new FormData()
    formData.append('file', file)
    const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
  },

  async queryDocument(docId, query) {
    const response = await axios.post(`${API_BASE_URL}/query`, {
      doc_id: docId,
      query: query
    })
    return response.data
  },

  async compareQuery(docId, query) {
    const response = await axios.post(`${API_BASE_URL}/compare`, {
      doc_id: docId,
      query: query
    })
    return response.data
  }
}
