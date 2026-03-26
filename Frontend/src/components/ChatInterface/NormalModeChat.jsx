import { Loader2 } from 'lucide-react'

export const NormalModeChat = ({ messages, querying }) => {
  if (messages.length === 0) {
    return (
      <div className="welcome-message">
        <h3>Ask anything about this document!</h3>
        <p>Try questions like:</p>
        <ul>
          <li>"What are the main topics covered?"</li>
          <li>"Summarize the key points"</li>
          <li>"What does it say about [specific topic]?"</li>
        </ul>
      </div>
    )
  }

  return (
    <>
      {messages.map((msg, idx) => (
        <div key={idx} className={`message ${msg.role}`}>
          <div className="message-content">
            {msg.content}
            {msg.relevant_nodes && msg.relevant_nodes.length > 0 && (
              <div className="relevant-nodes">
                <strong>Sources:</strong>
                <ul>
                  {msg.relevant_nodes.map((node, i) => (
                    <li key={i}>
                      {node.title} (Page {node.page})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      ))}
      {querying && (
        <div className="message assistant">
          <div className="message-content">
            <Loader2 className="spin" size={16} />
            Analyzing document...
          </div>
        </div>
      )}
    </>
  )
}
