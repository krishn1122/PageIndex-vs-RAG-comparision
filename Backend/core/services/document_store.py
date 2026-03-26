from pathlib import Path

class DocumentStore:
    def __init__(self):
        self.documents = {}
    
    def add_document(self, doc_id: str, filename: str):
        self.documents[doc_id] = {
            "filename": filename,
            "doc_id": doc_id,
            "status": "processing",
            "tree": None
        }
    
    def update_status(self, doc_id: str, status: str, tree=None):
        if doc_id in self.documents:
            self.documents[doc_id]["status"] = status
            if tree:
                self.documents[doc_id]["tree"] = tree
    
    def get_document(self, doc_id: str):
        return self.documents.get(doc_id)
    
    def delete_document(self, doc_id: str):
        if doc_id in self.documents:
            del self.documents[doc_id]
    
    def list_all(self):
        return [
            {
                "doc_id": doc_id,
                "filename": info["filename"],
                "status": info["status"]
            }
            for doc_id, info in self.documents.items()
        ]

document_store = DocumentStore()
