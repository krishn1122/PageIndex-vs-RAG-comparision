import json
import time
from pathlib import Path
from typing import Dict
import shutil
import pageindex.utils as utils
from fastapi import UploadFile, HTTPException

from core.config.settings import settings
from core.utils.llm import call_llm
from core.schemas.document import QueryRequest, QueryResponse
from core.services.traditional_rag import TraditionalRAG
from features.documents.repository import document_repository

traditional_rag = TraditionalRAG(openai_api_key=settings.OPENAI_API_KEY)

# Pre-load existing document (optional - only if file exists)
# earthmover_path = "/home/shubham-sharma/Documents/PageIndex-Vectorless-RAG/earthmover.pdf"
# if Path(earthmover_path).exists():
#     try:
#         traditional_rag.upload_document(earthmover_path, "trad-earthmover")
#         print("✓ Pre-loaded earthmover.pdf into Traditional RAG")
#     except Exception as e:
#         print(f"Warning: Could not pre-load traditional RAG: {e}")

class DocumentService:
    
    async def upload_document(self, file: UploadFile) -> Dict:
        if not file.filename.endswith('.pdf'):
            raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
        file_path = settings.UPLOAD_DIR / file.filename
        
        with file_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        try:
            # Upload to PageIndex
            result = document_repository.submit_document(str(file_path))
            doc_id = result["doc_id"]
            document_repository.add_document_to_store(doc_id, file.filename)
            
            # Also upload to Traditional RAG
            trad_doc_id = f"trad-{file.filename.replace('.pdf', '')}"
            try:
                traditional_rag.upload_document(str(file_path), trad_doc_id)
                print(f"✓ Uploaded {file.filename} to Traditional RAG as {trad_doc_id}")
            except Exception as trad_error:
                print(f"Warning: Traditional RAG upload failed: {trad_error}")
            
            return {
                "doc_id": doc_id,
                "filename": file.filename,
                "status": "processing",
                "message": "Document uploaded to both PageIndex and Traditional RAG."
            }
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error uploading document: {str(e)}")
    
    async def check_document_status(self, doc_id: str) -> Dict:
        doc_info = document_repository.get_document_info(doc_id)
        if not doc_info:
            raise HTTPException(status_code=404, detail="Document not found")
        
        try:
            is_ready = document_repository.is_retrieval_ready(doc_id)
            
            if is_ready and doc_info["status"] == "processing":
                tree = document_repository.get_tree(doc_id)
                document_repository.update_document_status(doc_id, "ready", tree)
            
            return {
                "doc_id": doc_id,
                "filename": doc_info["filename"],
                "status": doc_info["status"],
                "is_ready": is_ready
            }
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error checking status: {str(e)}")
    
    async def query_pageindex_document(self, request: QueryRequest) -> QueryResponse:
        doc_info = document_repository.get_document_info(request.doc_id)
        if not doc_info:
            raise HTTPException(status_code=404, detail="Document not found")
        
        if doc_info["status"] != "ready":
            raise HTTPException(status_code=400, detail="Document is not ready for querying")
        
        try:
            tree = doc_info["tree"]
            tree_without_text = utils.remove_fields(tree.copy(), fields=['text'])
            
            search_prompt = f"""
You are given a question and a tree structure of a document.
Each node contains a node id, node title, and a corresponding summary.
Your task is to find all nodes that are likely to contain the answer to the question.

Question: {request.query}

Document tree structure:
{json.dumps(tree_without_text, indent=2)}

Please reply in the following JSON format:
{{
    "thinking": "<Your thinking process on which nodes are relevant to the question>",
    "node_list": ["node_id_1", "node_id_2", ..., "node_id_n"]
}}
Directly return the final JSON structure. Do not output anything else.
"""
            
            search_result = await call_llm(search_prompt)
            search_result_json = json.loads(search_result)
            
            node_map = utils.create_node_mapping(tree)
            node_list = search_result_json["node_list"]
            relevant_content = "\n\n".join(node_map[node_id]["text"] for node_id in node_list)
            
            answer_prompt = f"""
Answer the question based on the context:

Question: {request.query}
Context: {relevant_content}

Provide a clear, concise answer based only on the context provided.
"""
            
            answer = await call_llm(answer_prompt)
            
            relevant_nodes_info = [
                {
                    "node_id": node_id,
                    "title": node_map[node_id]["title"],
                    "page": node_map[node_id].get("page_index", "N/A")
                }
                for node_id in node_list
            ]
            
            return QueryResponse(
                answer=answer,
                relevant_nodes=relevant_nodes_info,
                thinking=search_result_json.get("thinking")
            )
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error processing query: {str(e)}")
    
    def list_documents(self) -> Dict:
        return {"documents": document_repository.list_all_documents()}
    
    def delete_document(self, doc_id: str) -> Dict:
        doc_info = document_repository.get_document_info(doc_id)
        if not doc_info:
            raise HTTPException(status_code=404, detail="Document not found")
        
        document_repository.delete_document_from_store(doc_id)
        return {"message": "Document deleted successfully"}
    
    async def compare_methods(self, request: QueryRequest) -> Dict:
        # Determine PageIndex and Traditional RAG document IDs
        if request.doc_id.startswith("pi-"):
            pageindex_doc_id = request.doc_id
            # Try to find corresponding traditional doc by filename
            doc_info = document_repository.get_document_info(pageindex_doc_id)
            if doc_info:
                filename_base = doc_info["filename"].replace('.pdf', '')
                traditional_doc_id = f"trad-{filename_base}"
            else:
                traditional_doc_id = None
        else:
            pageindex_doc_id = request.doc_id
            traditional_doc_id = f"trad-{request.doc_id}"
        
        results = {}
        
        try:
            start_time = time.time()
            
            doc_info = document_repository.get_document_info(pageindex_doc_id)
            if not doc_info:
                raise HTTPException(status_code=404, detail=f"PageIndex document {pageindex_doc_id} not found")
            
            if doc_info["status"] != "ready":
                raise HTTPException(status_code=400, detail="PageIndex document not ready")
            
            tree = doc_info["tree"]
            tree_without_text = utils.remove_fields(tree.copy(), fields=['text'])
            
            search_prompt = f"""
You are given a question and a tree structure of a document.
Each node contains a node id, node title, and a corresponding summary.
Your task is to find all nodes that are likely to contain the answer to the question.

Question: {request.query}

Document tree structure:
{json.dumps(tree_without_text, indent=2)}

Please reply in the following JSON format:
{{
    "thinking": "<Your thinking process on which nodes are relevant to the question>",
    "node_list": ["node_id_1", "node_id_2", ..., "node_id_n"]
}}
Directly return the final JSON structure. Do not output anything else.
"""
            
            search_result = await call_llm(search_prompt)
            search_result_json = json.loads(search_result)
            
            node_map = utils.create_node_mapping(tree)
            node_list = search_result_json["node_list"]
            relevant_content = "\n\n".join(node_map[node_id]["text"] for node_id in node_list)
            
            answer_prompt = f"""
Answer the question based on the context:

Question: {request.query}
Context: {relevant_content}

Provide a clear, concise answer based only on the context provided.
"""
            
            answer = await call_llm(answer_prompt)
            pageindex_time = time.time() - start_time
            
            relevant_nodes_info = [
                {
                    "node_id": node_id,
                    "title": node_map[node_id]["title"],
                    "page": node_map[node_id].get("page_index", "N/A")
                }
                for node_id in node_list
            ]
            
            results["pageindex"] = {
                "answer": answer,
                "relevant_nodes": relevant_nodes_info,
                "thinking": search_result_json.get("thinking"),
                "method": "PageIndex (Reasoning Tree)",
                "response_time": round(pageindex_time, 2),
                "explainability": "Full transparency: LLM explains which sections selected and why",
                "citations": f"{len(relevant_nodes_info)} document sections with titles and pages"
            }
        except Exception as e:
            results["pageindex"] = {"error": str(e)}
        
        try:
            if not traditional_doc_id:
                raise ValueError("Traditional RAG document ID not found")
            
            start_time = time.time()
            trad_result = traditional_rag.query(traditional_doc_id, request.query)
            trad_time = time.time() - start_time
            
            trad_result["response_time"] = round(trad_time, 2)
            trad_result["citations"] = f"{len(trad_result['relevant_chunks'])} text chunks (no structure)"
            results["traditional"] = trad_result
        except ValueError as e:
            if "not found" in str(e).lower():
                results["traditional"] = {
                    "error": f"This document was not uploaded to Traditional RAG. To compare, please upload the document in Comparison Mode which uploads to both systems."
                }
            else:
                results["traditional"] = {"error": str(e)}
        except Exception as e:
            error_msg = str(e)
            if "not found" in error_msg.lower():
                results["traditional"] = {
                    "error": f"This document was not uploaded to Traditional RAG. To compare, please upload the document in Comparison Mode which uploads to both systems."
                }
            else:
                results["traditional"] = {"error": error_msg}
        
        return {
            "query": request.query,
            "comparison": results,
            "summary": {
                "pageindex_time": results.get("pageindex", {}).get("response_time", "N/A"),
                "traditional_time": results.get("traditional", {}).get("response_time", "N/A"),
                "pageindex_explainable": True,
                "traditional_explainable": False
            }
        }

document_service = DocumentService()
