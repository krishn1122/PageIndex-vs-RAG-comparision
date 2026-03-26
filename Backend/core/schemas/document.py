from pydantic import BaseModel
from typing import Optional, List

class QueryRequest(BaseModel):
    doc_id: str
    query: str

class QueryResponse(BaseModel):
    answer: str
    relevant_nodes: list
    thinking: Optional[str] = None

class DocumentUploadResponse(BaseModel):
    doc_id: str
    filename: str
    status: str
    message: str

class DocumentStatusResponse(BaseModel):
    doc_id: str
    filename: str
    status: str
    is_ready: bool

class DocumentListItem(BaseModel):
    doc_id: str
    filename: str
    status: str

