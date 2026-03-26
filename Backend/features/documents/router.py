from fastapi import APIRouter, UploadFile, File, HTTPException
from core.schemas.document import (
    QueryRequest, 
    QueryResponse, 
    DocumentUploadResponse,
    DocumentStatusResponse,
)
from features.documents.service import document_service

router = APIRouter(prefix="", tags=["documents"])

@router.get("/")
async def root():
    return {"message": "PageIndex Document Q&A API", "status": "running"}

@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile = File(...)):
    return await document_service.upload_document(file)

@router.get("/status/{doc_id}", response_model=DocumentStatusResponse)
async def check_status(doc_id: str):
    return await document_service.check_document_status(doc_id)

@router.post("/query", response_model=QueryResponse)
async def query_document(request: QueryRequest):
    return await document_service.query_pageindex_document(request)

@router.get("/documents")
async def list_documents():
    return document_service.list_documents()

@router.delete("/documents/{doc_id}")
async def delete_document(doc_id: str):
    return document_service.delete_document(doc_id)

@router.post("/compare")
async def compare_methods(request: QueryRequest):
    return await document_service.compare_methods(request)
