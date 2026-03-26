# PageIndex Backend

FastAPI-based backend server for the PageIndex RAG System, providing document processing and querying capabilities using both PageIndex and Traditional Vector RAG.

## 🏗️ Architecture

### Modular Structure

```
Backend/
├── core/                    # Core application components
│   ├── config/
│   │   └── settings.py     # Configuration and environment variables
│   ├── schemas/
│   │   └── document.py     # Pydantic request/response models
│   ├── services/
│   │   ├── traditional_rag.py  # Traditional RAG implementation
│   │   └── document_store.py   # In-memory document storage
│   └── utils/
│       └── llm.py          # LLM utility functions
├── features/               # Feature modules
│   └── documents/
│       ├── router.py       # API endpoints
│       ├── service.py      # Business logic
│       ├── repository.py   # Data access layer
│       └── schemas.py      # Feature-specific schemas
├── models/                 # Data models
├── uploads/               # PDF upload directory
├── main.py               # FastAPI application entry point
└── requirements.txt      # Python dependencies
```

## 🚀 Setup

### Prerequisites
- Python 3.8+
- OpenAI API Key
- PageIndex API Key

### Installation

1. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment**
   Create `.env` file:
   ```env
   PAGEINDEX_API_KEY=your_pageindex_api_key
   OPENAI_API_KEY=your_openai_api_key
   ```

4. **Run server**
   ```bash
   uvicorn main:app --reload
   ```
   Server: `http://localhost:8000`
   API Docs: `http://localhost:8000/docs`

## 📡 API Endpoints

### Document Management

#### Upload Document
```http
POST /upload
Content-Type: multipart/form-data

file: PDF file
```

**Response:**
```json
{
  "doc_id": "pi-abc123...",
  "filename": "document.pdf",
  "status": "processing",
  "message": "Document uploaded to both PageIndex and Traditional RAG."
}
```

#### List Documents
```http
GET /documents
```

**Response:**
```json
{
  "documents": [
    {
      "doc_id": "pi-abc123...",
      "filename": "document.pdf",
      "status": "ready"
    }
  ]
}
```

#### Check Status
```http
GET /status/{doc_id}
```

**Response:**
```json
{
  "doc_id": "pi-abc123...",
  "filename": "document.pdf",
  "status": "ready",
  "is_ready": true
}
```

#### Delete Document
```http
DELETE /documents/{doc_id}
```

### Querying

#### Query Document (PageIndex)
```http
POST /query
Content-Type: application/json

{
  "doc_id": "pi-abc123...",
  "query": "What is this document about?"
}
```

**Response:**
```json
{
  "answer": "This document discusses...",
  "relevant_nodes": [
    {
      "node_id": "node_1",
      "title": "Introduction",
      "page": 1
    }
  ],
  "thinking": "The question asks about..."
}
```

#### Compare Methods
```http
POST /compare
Content-Type: application/json

{
  "doc_id": "pi-abc123...",
  "query": "What is this document about?"
}
```

**Response:**
```json
{
  "query": "What is this document about?",
  "comparison": {
    "pageindex": {
      "answer": "...",
      "relevant_nodes": [...],
      "thinking": "...",
      "method": "PageIndex (Reasoning Tree)",
      "response_time": 2.5,
      "explainability": "Full transparency...",
      "citations": "3 document sections with titles and pages"
    },
    "traditional": {
      "answer": "...",
      "relevant_chunks": [...],
      "method": "Traditional Vector RAG",
      "response_time": 1.8,
      "explainability": "Black-box vector similarity search...",
      "citations": "3 text chunks (no structure)"
    }
  },
  "summary": {
    "pageindex_time": 2.5,
    "traditional_time": 1.8,
    "pageindex_explainable": true,
    "traditional_explainable": false
  }
}
```

## 🔧 Core Components

### Traditional RAG (`core/services/traditional_rag.py`)

Implements classic vector-based RAG:
1. **PDF Text Extraction** - PyPDF2
2. **Text Chunking** - 500 words with 50-word overlap
3. **Embeddings** - OpenAI `text-embedding-3-small`
4. **Vector Search** - FAISS IndexFlatL2
5. **Answer Generation** - GPT-4o-mini

**Key Methods:**
- `upload_document(pdf_path, doc_id)` - Process and index PDF
- `query(doc_id, question, top_k=3)` - Query with vector search

### Document Service (`features/documents/service.py`)

Business logic orchestration:
- `upload_document()` - Upload to both PageIndex and Traditional RAG
- `query_pageindex_document()` - Query using PageIndex
- `compare_methods()` - Side-by-side comparison

### Repository (`features/documents/repository.py`)

Data access layer for PageIndex client and document store.

## 🔐 Configuration

### Environment Variables (`core/config/settings.py`)

```python
PAGEINDEX_API_KEY: str      # PageIndex API key
OPENAI_API_KEY: str         # OpenAI API key
UPLOAD_DIR: Path            # Upload directory (default: "uploads")
CORS_ORIGINS: list          # Allowed CORS origins
```

## 📊 Data Flow

### Upload Flow
```
Client → Router → Service → [PageIndex API, Traditional RAG]
                           ↓
                    Document Store (in-memory)
```

### Query Flow (Comparison)
```
Client → Router → Service → PageIndex API → LLM
                         ↓
                    Traditional RAG → FAISS → LLM
                         ↓
                    Merge Results → Client
```

## 🧪 Testing

Run the Traditional RAG test:
```bash
python test_traditional_rag.py
```

## 📝 Adding New Features

1. Create feature directory in `features/`
2. Add `router.py`, `service.py`, `repository.py`
3. Register router in `main.py`
4. Add schemas in `core/schemas/` or feature-specific `schemas.py`

## 🐛 Common Issues

### Document not found
- Ensure document upload completed successfully
- Check document status is "ready"
- Verify correct doc_id format

### Traditional RAG errors
- Check OpenAI API key is valid
- Ensure sufficient API quota
- Verify PDF is readable

### CORS errors
- Add frontend URL to `CORS_ORIGINS` in settings

## 📚 Dependencies

- **fastapi** - Web framework
- **uvicorn** - ASGI server
- **pageindex** - PageIndex client
- **openai** - OpenAI API client
- **faiss-cpu** - Vector similarity search
- **PyPDF2** - PDF processing
- **pydantic** - Data validation
- **python-dotenv** - Environment variables

## 🔄 Development

### Auto-reload
```bash
uvicorn main:app --reload
```

### API Documentation
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Logs
Server logs show:
- Upload confirmations
- Traditional RAG processing
- Error traces

## 🚀 Production Deployment

1. Set environment variables
2. Use production ASGI server (Gunicorn + Uvicorn)
3. Configure CORS for production domain
4. Set up persistent storage for uploads
5. Consider caching for frequently accessed documents

## 📧 Support

For backend-specific issues, check:
- FastAPI logs
- API documentation at `/docs`
- Environment variable configuration
