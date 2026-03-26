import { GitCompare, Loader2, Award, Zap, Eye } from 'lucide-react'

export const ComparisonModeChat = ({ comparisonResults, comparingQuery }) => {
  if (!comparisonResults) {
    return (
      <div className="welcome-message">
        <GitCompare size={48} />
        <h3>Compare PageIndex vs Traditional RAG</h3>
        <p>Ask a question to see how both methods perform:</p>
        <ul>
          <li>⚡ Response time comparison</li>
          <li>🔍 Explainability analysis</li>
          <li>📊 Citation quality</li>
          <li>✨ Answer quality side-by-side</li>
        </ul>
      </div>
    )
  }

  return (
    <>
      <div className="comparison-results">
        <div className="comparison-query">
          <h4>Question: {comparisonResults.query}</h4>
        </div>

        <div className="performance-summary">
          <h3><Award size={20} /> Performance Comparison</h3>
          <div className="metrics-grid">
            <div className="metric">
              <Zap size={24} />
              <span className="metric-label">PageIndex Time</span>
              <span className="metric-value">{comparisonResults.summary.pageindex_time}s</span>
            </div>
            <div className="metric">
              <Zap size={24} />
              <span className="metric-label">Traditional Time</span>
              <span className="metric-value">{comparisonResults.summary.traditional_time}s</span>
            </div>
            <div className="metric">
              <Eye size={24} />
              <span className="metric-label">PageIndex Explainable</span>
              <span className="metric-value">{comparisonResults.summary.pageindex_explainable ? '✅ Yes' : '❌ No'}</span>
            </div>
            <div className="metric">
              <Eye size={24} />
              <span className="metric-label">Traditional Explainable</span>
              <span className="metric-value">{comparisonResults.summary.traditional_explainable ? '✅ Yes' : '❌ No'}</span>
            </div>
          </div>
        </div>

        <div className="side-by-side">
          <div className="result-panel pageindex-panel">
            <div className="panel-header">
              <h3>🌳 PageIndex (Reasoning Tree)</h3>
            </div>
            {comparisonResults.comparison.pageindex?.error ? (
              <div className="error-state">❌ {comparisonResults.comparison.pageindex.error}</div>
            ) : (
              <>
                <div className="result-metrics">
                  <div className="result-metric">
                    <strong>⏱️ Time:</strong> {comparisonResults.comparison.pageindex.response_time}s
                  </div>
                  <div className="result-metric">
                    <strong>📄 Citations:</strong> {comparisonResults.comparison.pageindex.citations}
                  </div>
                </div>
                
                {comparisonResults.comparison.pageindex.thinking && (
                  <div className="thinking-section">
                    <strong>🧠 LLM Reasoning:</strong>
                    <p className="thinking-text">{comparisonResults.comparison.pageindex.thinking}</p>
                  </div>
                )}
                
                <div className="sources-section">
                  <strong>📍 Relevant Sections:</strong>
                  <ul>
                    {comparisonResults.comparison.pageindex.relevant_nodes?.map((node, i) => (
                      <li key={i}>
                        <span className="node-id">Node {node.node_id}:</span> {node.title} <span className="page-num">(Page {node.page})</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="answer-section">
                  <strong>✍️ Answer:</strong>
                  <p className="answer-text">{comparisonResults.comparison.pageindex.answer}</p>
                </div>
              </>
            )}
          </div>

          <div className="result-panel traditional-panel">
            <div className="panel-header">
              <h3>🔍 Traditional RAG (Vector Search)</h3>
            </div>
            {comparisonResults.comparison.traditional?.error ? (
              <div className="error-state">❌ {comparisonResults.comparison.traditional.error}</div>
            ) : (
              <>
                <div className="result-metrics">
                  <div className="result-metric">
                    <strong>⏱️ Time:</strong> {comparisonResults.comparison.traditional.response_time}s
                  </div>
                  <div className="result-metric">
                    <strong>📄 Citations:</strong> {comparisonResults.comparison.traditional.citations}
                  </div>
                </div>
                
                <div className="explainability-warning">
                  <strong>💡 Explainability:</strong>
                  <p>{comparisonResults.comparison.traditional.explainability}</p>
                </div>
                
                <div className="sources-section">
                  <strong>📍 Retrieved Chunks:</strong>
                  <ul>
                    {comparisonResults.comparison.traditional.relevant_chunks?.slice(0, 3).map((chunk, i) => (
                      <li key={i}>
                        <span className="chunk-id">Chunk #{chunk.chunk_id}:</span> Similarity: {chunk.similarity_score.toFixed(3)}
                        <p className="chunk-preview">{chunk.text.substring(0, 100)}...</p>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="answer-section">
                  <strong>✍️ Answer:</strong>
                  <p className="answer-text">{comparisonResults.comparison.traditional.answer}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      {comparingQuery && (
        <div className="comparing-state">
          <Loader2 className="spin" size={32} />
          <p>Running comparison on both systems...</p>
        </div>
      )}
    </>
  )
}
