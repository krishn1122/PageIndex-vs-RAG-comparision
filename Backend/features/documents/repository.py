from pathlib import Path
from pageindex import PageIndexClient
import pageindex.utils as utils
from core.config.settings import settings
from core.services.document_store import document_store

class DocumentRepository:
    def __init__(self):
        self.pi_client = PageIndexClient(api_key=settings.PAGEINDEX_API_KEY)
    
    def submit_document(self, file_path: str):
        return self.pi_client.submit_document(file_path)
    
    def is_retrieval_ready(self, doc_id: str):
        return self.pi_client.is_retrieval_ready(doc_id)
    
    def get_tree(self, doc_id: str):
        return self.pi_client.get_tree(doc_id, node_summary=True)['result']
    
    def get_document_info(self, doc_id: str):
        return document_store.get_document(doc_id)
    
    def add_document_to_store(self, doc_id: str, filename: str):
        document_store.add_document(doc_id, filename)
    
    def update_document_status(self, doc_id: str, status: str, tree=None):
        document_store.update_status(doc_id, status, tree)
    
    def delete_document_from_store(self, doc_id: str):
        document_store.delete_document(doc_id)
    
    def list_all_documents(self):
        return document_store.list_all()

document_repository = DocumentRepository()
