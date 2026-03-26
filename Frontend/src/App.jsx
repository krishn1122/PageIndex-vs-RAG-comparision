import { useState } from 'react'
import { Header } from './components/Header'
import { DocumentUpload } from './components/DocumentUpload'
import { DocumentList } from './components/DocumentList'
import { ChatInterface } from './components/ChatInterface'
import { useDocuments } from './hooks/useDocuments'
import { useDocumentUpload } from './hooks/useDocumentUpload'
import { useQuery } from './hooks/useQuery'
import { useDocumentPolling } from './hooks/useDocumentPolling'
import './App.css'

function App() {
  const [comparisonMode, setComparisonMode] = useState(false)
  
  const { documents, selectedDoc, setSelectedDoc, loadDocuments, selectDocument } = useDocuments()
  
  const { uploadFile, uploading, handleFileChange, handleUpload } = useDocumentUpload(
    setSelectedDoc,
    loadDocuments
  )
  
  const {
    messages,
    query,
    setQuery,
    querying,
    comparisonResults,
    comparingQuery,
    handleQuery,
    resetMessages
  } = useQuery(selectedDoc, comparisonMode)
  
  useDocumentPolling(selectedDoc, setSelectedDoc, loadDocuments)

  const handleModeChange = (isComparisonMode) => {
    if (isComparisonMode) {
      resetMessages()
    } else {
      resetMessages()
    }
  }

  return (
    <div className="app">
      <Header 
        comparisonMode={comparisonMode}
        setComparisonMode={setComparisonMode}
        onModeChange={handleModeChange}
      />

      <div className="main-container">
        <aside className="sidebar">
          <DocumentUpload
            uploadFile={uploadFile}
            uploading={uploading}
            handleFileChange={handleFileChange}
            handleUpload={handleUpload}
          />
          
          <DocumentList
            documents={documents}
            selectedDoc={selectedDoc}
            onSelectDocument={selectDocument}
          />
        </aside>

        <main className="chat-section">
          <ChatInterface
            selectedDoc={selectedDoc}
            comparisonMode={comparisonMode}
            messages={messages}
            query={query}
            setQuery={setQuery}
            querying={querying}
            comparisonResults={comparisonResults}
            comparingQuery={comparingQuery}
            handleQuery={handleQuery}
          />
        </main>
      </div>
    </div>
  )
}

export default App
