"""
Traditional Vector-based RAG Implementation
Uses chunking + embeddings + FAISS vector search
"""
import os
from typing import List, Dict
from pathlib import Path
import PyPDF2
from openai import OpenAI
import numpy as np
import faiss
import pickle

class TraditionalRAG:
    def __init__(self, openai_api_key: str):
        self.client = OpenAI(api_key=openai_api_key)
        self.documents = {}  # doc_id -> {chunks, embeddings, index, metadata}
        
    def extract_text_from_pdf(self, pdf_path: str) -> str:
        """Extract text from PDF"""
        with open(pdf_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            text = ""
            for page_num, page in enumerate(reader.pages):
                text += f"\n--- Page {page_num + 1} ---\n"
                text += page.extract_text()
        return text
    
    def chunk_text(self, text: str, chunk_size: int = 500, overlap: int = 50) -> List[Dict]:
        """
        Split text into overlapping chunks
        This is the traditional RAG approach - arbitrary splitting
        """
        chunks = []
        words = text.split()
        
        for i in range(0, len(words), chunk_size - overlap):
            chunk_words = words[i:i + chunk_size]
            chunk_text = " ".join(chunk_words)
            
            chunks.append({
                "text": chunk_text,
                "chunk_id": len(chunks),
                "start_word": i,
                "end_word": i + len(chunk_words)
            })
        
        return chunks
    
    def get_embeddings(self, texts: List[str]) -> np.ndarray:
        """Get OpenAI embeddings for text chunks"""
        response = self.client.embeddings.create(
            model="text-embedding-3-small",
            input=texts
        )
        
        embeddings = [item.embedding for item in response.data]
        return np.array(embeddings, dtype=np.float32)
    
    def upload_document(self, pdf_path: str, doc_id: str) -> Dict:
        """
        Process PDF for traditional RAG:
        1. Extract text
        2. Chunk into pieces
        3. Generate embeddings
        4. Build FAISS index
        """
        # Extract text
        full_text = self.extract_text_from_pdf(pdf_path)
        
        # Chunk text
        chunks = self.chunk_text(full_text)
        chunk_texts = [chunk["text"] for chunk in chunks]
        
        # Generate embeddings
        embeddings = self.get_embeddings(chunk_texts)
        
        # Build FAISS index for similarity search
        dimension = embeddings.shape[1]
        index = faiss.IndexFlatL2(dimension)
        index.add(embeddings)
        
        # Store document data
        self.documents[doc_id] = {
            "chunks": chunks,
            "embeddings": embeddings,
            "index": index,
            "filename": Path(pdf_path).name
        }
        
        return {
            "doc_id": doc_id,
            "num_chunks": len(chunks),
            "embedding_dimension": dimension
        }
    
    def query(self, doc_id: str, question: str, top_k: int = 3) -> Dict:
        """
        Traditional RAG query:
        1. Embed the question
        2. Find most similar chunks via vector search
        3. Generate answer from retrieved chunks
        """
        if doc_id not in self.documents:
            raise ValueError(f"Document {doc_id} not found")
        
        doc_data = self.documents[doc_id]
        
        # Embed the question
        question_embedding = self.get_embeddings([question])[0]
        
        # Search for similar chunks using FAISS
        distances, indices = doc_data["index"].search(
            question_embedding.reshape(1, -1), 
            top_k
        )
        
        # Retrieve relevant chunks
        relevant_chunks = [
            {
                "chunk_id": int(idx),
                "text": doc_data["chunks"][idx]["text"],
                "similarity_score": float(1 / (1 + distances[0][i]))  # Convert distance to similarity
            }
            for i, idx in enumerate(indices[0])
        ]
        
        # Combine retrieved chunks as context
        context = "\n\n".join([chunk["text"] for chunk in relevant_chunks])
        
        # Generate answer using LLM
        response = self.client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant. Answer the question based on the provided context."
                },
                {
                    "role": "user",
                    "content": f"Context:\n{context}\n\nQuestion: {question}\n\nAnswer:"
                }
            ],
            temperature=0
        )
        
        answer = response.choices[0].message.content.strip()
        
        return {
            "answer": answer,
            "relevant_chunks": relevant_chunks,
            "method": "Traditional Vector RAG",
            "explainability": "Black-box vector similarity search - no reasoning shown"
        }
