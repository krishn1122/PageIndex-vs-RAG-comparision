import { useState } from 'react'
import { documentService } from '../services/documentService'
import { ERROR_MESSAGES } from '../constants/messages'

export const useQuery = (selectedDoc, comparisonMode) => {
  const [messages, setMessages] = useState([])
  const [query, setQuery] = useState('')
  const [querying, setQuerying] = useState(false)
  const [comparisonResults, setComparisonResults] = useState(null)
  const [comparingQuery, setComparingQuery] = useState(false)

  const handleQuery = async (e) => {
    e.preventDefault()
    if (!query.trim() || !selectedDoc || selectedDoc.status !== 'ready') return

    if (comparisonMode) {
      handleComparisonQuery()
      return
    }

    const userMessage = { role: 'user', content: query }
    setMessages(prev => [...prev, userMessage])
    setQuery('')
    setQuerying(true)

    try {
      const response = await documentService.queryDocument(selectedDoc.doc_id, query)

      const assistantMessage = {
        role: 'assistant',
        content: response.answer,
        relevant_nodes: response.relevant_nodes,
        thinking: response.thinking
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error querying document:', error)
      const errorMessage = {
        role: 'assistant',
        content: ERROR_MESSAGES.QUERY_FAILED,
        error: true
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setQuerying(false)
    }
  }

  const handleComparisonQuery = async () => {
    setComparingQuery(true)
    const currentQuery = query
    setQuery('')

    try {
      const response = await documentService.compareQuery(selectedDoc.doc_id, currentQuery)
      setComparisonResults({
        query: currentQuery,
        ...response
      })
    } catch (error) {
      console.error('Error comparing:', error)
      alert(ERROR_MESSAGES.COMPARISON_FAILED)
    } finally {
      setComparingQuery(false)
    }
  }

  const resetMessages = () => {
    setMessages([])
    setComparisonResults(null)
  }

  return {
    messages,
    query,
    setQuery,
    querying,
    comparisonResults,
    comparingQuery,
    handleQuery,
    resetMessages
  }
}
