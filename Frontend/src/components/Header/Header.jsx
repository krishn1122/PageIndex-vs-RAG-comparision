import { MessageSquare, GitCompare } from 'lucide-react'
import { APP_CONFIG } from '../../config/config'
import './Header.css'

export const Header = ({ comparisonMode, setComparisonMode, onModeChange }) => {
  const handleNormalMode = () => {
    setComparisonMode(false)
    onModeChange(false)
  }

  const handleComparisonMode = () => {
    setComparisonMode(true)
    onModeChange(true)
  }

  return (
    <header className="header">
      <div className="header-content">
        <h1>📚 {APP_CONFIG.title}</h1>
        <p>{APP_CONFIG.description}</p>
      </div>
      <div className="mode-toggle">
        <button 
          className={`mode-btn ${!comparisonMode ? 'active' : ''}`}
          onClick={handleNormalMode}
        >
          <MessageSquare size={18} />
          Normal Mode
        </button>
        <button 
          className={`mode-btn ${comparisonMode ? 'active' : ''}`}
          onClick={handleComparisonMode}
        >
          <GitCompare size={18} />
          Comparison Mode
        </button>
      </div>
    </header>
  )
}
