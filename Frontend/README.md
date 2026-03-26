# PageIndex Frontend

Modern React application for the PageIndex RAG System, providing an intuitive interface for document management and intelligent querying with side-by-side RAG comparison.

## 🏗️ Architecture

### Component Structure

```
Frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   ├── Header.css
│   │   │   └── index.js
│   │   ├── DocumentUpload/
│   │   │   ├── DocumentUpload.jsx
│   │   │   ├── DocumentUpload.css
│   │   │   └── index.js
│   │   ├── DocumentList/
│   │   │   ├── DocumentList.jsx
│   │   │   ├── DocumentList.css
│   │   │   └── index.js
│   │   └── ChatInterface/
│   │       ├── ChatInterface.jsx
│   │       ├── NormalModeChat.jsx
│   │       ├── ComparisonModeChat.jsx
│   │       ├── ChatInterface.css
│   │       └── index.js
│   ├── hooks/              # Custom React hooks
│   │   ├── useDocuments.js
│   │   ├── useDocumentUpload.js
│   │   ├── useQuery.js
│   │   └── useDocumentPolling.js
│   ├── services/           # API service layer
│   │   └── documentService.js
│   ├── config/             # Configuration
│   │   └── config.js
│   ├── constants/          # Constants and messages
│   │   └── messages.js
│   ├── App.jsx            # Main application component
│   ├── App.css            # Global styles
│   ├── main.jsx           # Application entry point
│   └── index.css          # Base styles
├── public/                # Static assets
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## 🚀 Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure API endpoint**
   Update `src/config/config.js` if needed:
   ```javascript
   export const API_BASE_URL = 'http://localhost:8000'
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Application: `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Components

### Header (`components/Header/`)
Application header with mode toggle.

**Props:**
- `comparisonMode: boolean` - Current mode state
- `setComparisonMode: function` - Mode setter
- `onModeChange: function` - Mode change handler

### DocumentUpload (`components/DocumentUpload/`)
File upload interface for PDFs.

**Props:**
- `uploadFile: File` - Selected file
- `uploading: boolean` - Upload state
- `handleFileChange: function` - File selection handler
- `handleUpload: function` - Upload trigger

### DocumentList (`components/DocumentList/`)
Sidebar list of uploaded documents.

**Props:**
- `documents: Array` - Document list
- `selectedDoc: Object` - Currently selected document
- `onSelectDocument: function` - Document selection handler

### ChatInterface (`components/ChatInterface/`)
Main chat interface with mode switching.

**Props:**
- `selectedDoc: Object` - Selected document
- `comparisonMode: boolean` - Current mode
- `messages: Array` - Chat messages (Normal mode)
- `query: string` - Current query
- `setQuery: function` - Query setter
- `querying: boolean` - Query state
- `comparisonResults: Object` - Comparison results
- `comparingQuery: boolean` - Comparison state
- `handleQuery: function` - Query handler

#### NormalModeChat
Displays chat messages with sources.

#### ComparisonModeChat
Side-by-side comparison view with metrics.

## 🪝 Custom Hooks

### useDocuments
Manages document list and selection.

**Returns:**
```javascript
{
  documents: Array,
  selectedDoc: Object,
  setSelectedDoc: function,
  loadDocuments: function,
  selectDocument: function
}
```

### useDocumentUpload
Handles file upload logic.

**Parameters:**
- `setSelectedDoc: function`
- `loadDocuments: function`

**Returns:**
```javascript
{
  uploadFile: File,
  uploading: boolean,
  handleFileChange: function,
  handleUpload: function
}
```

### useQuery
Manages querying and comparison.

**Parameters:**
- `selectedDoc: Object`
- `comparisonMode: boolean`

**Returns:**
```javascript
{
  messages: Array,
  query: string,
  setQuery: function,
  querying: boolean,
  comparisonResults: Object,
  comparingQuery: boolean,
  handleQuery: function,
  resetMessages: function
}
```

### useDocumentPolling
Polls document status for processing documents.

**Parameters:**
- `selectedDoc: Object`
- `setSelectedDoc: function`
- `loadDocuments: function`

## 🔌 Services

### documentService (`services/documentService.js`)

API client using Axios.

**Methods:**
- `getDocuments()` - Fetch all documents
- `getDocumentStatus(docId)` - Check document status
- `uploadDocument(file)` - Upload PDF
- `queryDocument(docId, query)` - Query PageIndex
- `compareQuery(docId, query)` - Compare both RAG methods

## ⚙️ Configuration

### API Configuration (`config/config.js`)
```javascript
export const API_BASE_URL = 'http://localhost:8000'
export const APP_CONFIG = {
  appName: 'PageIndex RAG',
  pollInterval: 2000  // Status polling interval (ms)
}
```

### Messages (`constants/messages.js`)
Centralized error and success messages.

## 🎯 User Flows

### Upload Flow
1. User selects PDF file
2. Click "Upload" button
3. File sent to backend (both RAG systems)
4. Document appears in sidebar with "processing" status
5. Auto-polling checks status every 2 seconds
6. Status updates to "ready" when complete

### Normal Query Flow
1. User selects ready document
2. Types question in chat input
3. Submits query
4. Response shows:
   - Answer text
   - Relevant document sections
   - LLM reasoning trace
   - Source citations with page numbers

### Comparison Query Flow
1. User toggles to "Comparison Mode"
2. Selects ready document
3. Types question
4. Submits query
5. Side-by-side results show:
   - **Left**: PageIndex results with reasoning
   - **Right**: Traditional RAG results
   - Performance metrics (response time)
   - Explainability comparison

## 🎨 Styling

### CSS Architecture
- `index.css` - Global resets and base styles
- `App.css` - Main layout and shared styles
- Component-specific CSS in component folders

### Design System
- **Colors**: Purple gradient theme
- **Typography**: System fonts
- **Layout**: Flexbox-based responsive design
- **Icons**: Lucide React

## 🧪 Development

### Hot Module Replacement
Vite provides instant HMR for fast development.

### Browser DevTools
- React DevTools for component inspection
- Network tab for API debugging
- Console for error tracking

## 📦 Dependencies

### Core
- **react** - UI library
- **react-dom** - React DOM renderer
- **axios** - HTTP client
- **lucide-react** - Icon library

### Development
- **vite** - Build tool and dev server
- **@vitejs/plugin-react** - React plugin for Vite

## 🚀 Build & Deploy

### Production Build
```bash
npm run build
```
Output: `dist/` directory

### Preview Production Build
```bash
npm run preview
```

### Deploy
Deploy the `dist/` folder to:
- Netlify
- Vercel
- AWS S3 + CloudFront
- Any static hosting service

## 🐛 Common Issues

### API Connection Failed
- Verify backend is running on `http://localhost:8000`
- Check CORS configuration in backend
- Update `API_BASE_URL` in config if needed

### Document Status Not Updating
- Check browser console for errors
- Verify polling is active (useDocumentPolling)
- Ensure backend status endpoint is working

### Upload Not Working
- Check file is PDF format
- Verify backend upload endpoint
- Check browser console for errors

## 🔄 State Management

Currently uses React hooks for state management:
- Local component state with `useState`
- Side effects with `useEffect`
- Custom hooks for shared logic

For larger applications, consider:
- Redux Toolkit
- Zustand
- React Query

## 📱 Responsive Design

The application is responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## ♿ Accessibility

- Semantic HTML elements
- Keyboard navigation support
- ARIA labels where needed
- Focus management

## 🔐 Security

- No sensitive data in localStorage
- API keys handled by backend
- CORS protection
- Input validation

## 📧 Support

For frontend-specific issues:
- Check browser console
- Verify API responses in Network tab
- Test with React DevTools
