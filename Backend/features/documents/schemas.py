from pydantic import BaseModel
from typing import Optional

class NodeInfo(BaseModel):
    node_id: str
    title: str
    page: str

class ComparisonSummary(BaseModel):
    pageindex_time: str
    traditional_time: str
    pageindex_explainable: bool
    traditional_explainable: bool
