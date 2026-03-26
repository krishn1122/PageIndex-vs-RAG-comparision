# PageIndex - Vectorless RAG System

A modern Document Q&A application comparing **PageIndex** (reasoning tree-based RAG) with **Traditional Vector RAG** for intelligent document querying and analysis.

![Dashboard](image.png)

## 🌟 Features

### Dual RAG Comparison
- **PageIndex RAG**: Hierarchical reasoning tree with explainable AI
- **Traditional Vector RAG**: FAISS-based semantic search with embeddings
- **Side-by-side comparison**: Evaluate both approaches in real-time

### Document Management
- PDF upload and processing
- Real-time document status tracking
- Multi-document support
- Automatic upload to both RAG systems

### Intelligent Querying
- **Normal Mode**: Query documents using PageIndex reasoning tree
- **Comparison Mode**: Compare PageIndex vs Traditional RAG responses
- Full explainability with reasoning traces
- Source citations with page numbers

### Modern UI/UX
- Clean, responsive React interface
- Real-time processing status
- Interactive chat interface
- Document selection sidebar

## 🏗️ Architecture

### Backend (FastAPI)
```
Backend/
├── core/
│   ├── config/          # Settings and configuration
│   ├── schemas/         # Pydantic models
│   ├── services/        # Business logic (Traditional RAG)
│   └── utils/           # LLM utilities
├── features/
│   └── documents/       # Document management feature
│       ├── router.py    # API endpoints
│       ├── service.py   # Document service logic
│       └── repository.py # Data access layer
├── models/              # Data models
└── main.py             # FastAPI application entry
```

### Frontend (React + Vite)
```
Frontend/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── Header/
│   │   ├── DocumentUpload/
│   │   ├── DocumentList/
│   │   └── ChatInterface/
│   ├── hooks/          # Custom React hooks
│   ├── services/       # API service layer
│   ├── config/         # Configuration
│   ├── constants/      # Constants and messages
│   └── App.jsx         # Main application
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- OpenAI API Key
- PageIndex API Key

### Backend Setup

1. **Navigate to Backend directory**
   ```bash
   cd Backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   Create a `.env` file in the Backend directory:
   ```env
   PAGEINDEX_API_KEY=your_pageindex_api_key
   OPENAI_API_KEY=your_openai_api_key
   ```

5. **Run the server**
   ```bash
   uvicorn main:app --reload
   ```
   Server runs at `http://localhost:8000`

### Frontend Setup

1. **Navigate to Frontend directory**
   ```bash
   cd Frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Application runs at `http://localhost:5173`

## 📖 Usage

### Upload Documents
1. Click "Choose PDF file" in the sidebar
2. Select a PDF document
3. Click "Upload" - document is automatically sent to both RAG systems
4. Wait for processing to complete (status updates automatically)

### Query Documents (Normal Mode)
1. Select a document from the sidebar
2. Wait for status to show "ready"
3. Type your question in the chat input
4. View the answer with source citations and reasoning

### Compare RAG Methods (Comparison Mode)
1. Toggle to "Comparison Mode" using the header button
2. Select a document from the sidebar
3. Ask a question
4. View side-by-side comparison:
   - **PageIndex**: Explainable reasoning with document structure
   - **Traditional RAG**: Vector similarity search results
   - Performance metrics and response times

## 🔧 Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **PageIndex**: Vectorless RAG with reasoning trees
- **OpenAI**: GPT-4o-mini for answer generation, text-embedding-3-small for embeddings
- **FAISS**: Vector similarity search (Traditional RAG)
- **PyPDF2**: PDF text extraction
- **Pydantic**: Data validation

### Frontend
- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Axios**: HTTP client
- **Lucide React**: Icon library
- **CSS3**: Styling

## 🎯 Key Differences: PageIndex vs Traditional RAG

| Feature | PageIndex RAG | Traditional Vector RAG |
|---------|--------------|------------------------|
| **Approach** | Hierarchical reasoning tree | Flat vector embeddings |
| **Explainability** | Full reasoning trace shown | Black-box similarity search |
| **Context** | Structured document sections | Arbitrary text chunks |
| **Citations** | Section titles + page numbers | Chunk IDs only |
| **Performance** | Semantic understanding | Fast vector search |
| **Scalability** | API-based processing | In-memory FAISS index |

## 📝 API Endpoints

### Document Management
- `POST /upload` - Upload PDF to both RAG systems
- `GET /documents` - List all uploaded documents
- `GET /status/{doc_id}` - Check document processing status
- `DELETE /documents/{doc_id}` - Delete a document

### Querying
- `POST /query` - Query using PageIndex RAG
- `POST /compare` - Compare both RAG methods side-by-side

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **PageIndex** for the innovative vectorless RAG approach
- **OpenAI** for GPT and embedding models
- **FAISS** by Facebook Research for efficient similarity search
- **FastAPI** and **React** communities for excellent frameworks

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using PageIndex, FastAPI, and React**
