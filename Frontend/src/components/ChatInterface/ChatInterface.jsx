import { MessageSquare, Loader2, FileText, GitCompare, Send } from 'lucide-react'
import { NormalModeChat } from './NormalModeChat'
import { ComparisonModeChat } from './ComparisonModeChat'
import { PLACEHOLDER_TEXT } from '../../constants/messages'
import './ChatInterface.css'

export const ChatInterface = ({ 
  selectedDoc,
  comparisonMode,
  messages,
  query,
  setQuery,
  querying,
  comparisonResults,
  comparingQuery,
  handleQuery
}) => {
  if (!selectedDoc) {
    return (
      <div className="empty-chat">
        <MessageSquare size={64} />
        <h2>No Document Selected</h2>
        <p>Upload a document or select one from the sidebar to start asking questions</p>
      </div>
    )
  }

  if (selectedDoc.status === 'processing') {
    return (
      <div className="processing-state">
        <Loader2 className="spin" size={64} />
        <h2>Processing Document</h2>
        <p>Building reasoning tree for {selectedDoc.filename}...</p>
        <p className="processing-note">This may take a few moments</p>
      </div>
    )
  }

  return (
    <>
      <div className="chat-header">
        <FileText size={20} />
        <span>{selectedDoc.filename}</span>
        {comparisonMode && <span className="comparison-badge"><GitCompare size={16} /> Comparison Mode</span>}
      </div>

      <div className="messages-container">
        {comparisonMode ? (
          <ComparisonModeChat 
            comparisonResults={comparisonResults}
            comparingQuery={comparingQuery}
          />
        ) : (
          <NormalModeChat 
            messages={messages}
            querying={querying}
          />
        )}
      </div>

      <form onSubmit={handleQuery} className="query-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={comparisonMode ? PLACEHOLDER_TEXT.COMPARISON_MODE : PLACEHOLDER_TEXT.NORMAL_MODE}
          disabled={(comparisonMode ? comparingQuery : querying) || selectedDoc.status !== 'ready'}
          className="query-input"
        />
        <button
          type="submit"
          disabled={!query.trim() || (comparisonMode ? comparingQuery : querying) || selectedDoc.status !== 'ready'}
          className="send-btn"
        >
          {comparisonMode ? <GitCompare size={20} /> : <Send size={20} />}
        </button>
      </form>
    </>
  )
}
