from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Any, Dict
from datetime import datetime

# Auth Schemas
class UserCreate(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user_id: str
    name: str
    email: str

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    created_at: datetime

    class Config:
        from_attributes = True

# Project Schemas
class ProjectCreate(BaseModel):
    title: str
    domain: str
    keywords: List[str] = []
    objective: Optional[str] = None

class ProjectResponse(BaseModel):
    id: str
    user_id: str
    title: str
    domain: str
    keywords: List[str]
    objective: Optional[str]
    status: str
    created_at: datetime
    paper_count: Optional[int] = 0

    class Config:
        from_attributes = True

# Paper Schemas
class PaperFetchRequest(BaseModel):
    query: str
    source: str = "semantic_scholar"  # semantic_scholar, arxiv, openalex
    max_results: int = 5

class PaperResponse(BaseModel):
    id: str
    project_id: str
    title: str
    authors: List[str]
    year: Optional[int]
    source: Optional[str]
    file_path: Optional[str]
    doi: Optional[str]
    added_via: str
    chunk_count: Optional[int] = 0

    class Config:
        from_attributes = True

# Concept Schemas
class ConceptResponse(BaseModel):
    id: str
    project_id: str
    name: str
    description: Optional[str]
    category: str
    paper_ids: List[str] = []

    class Config:
        from_attributes = True

# Graph Schemas
class GraphNode(BaseModel):
    id: str
    label: str
    type: str  # paper, concept, method, dataset, author
    data: Dict[str, Any] = {}

class GraphEdgeSchema(BaseModel):
    id: str
    source: str
    target: str
    label: str
    relation: str

class KnowledgeGraphResponse(BaseModel):
    nodes: List[GraphNode]
    edges: List[GraphEdgeSchema]

# Citation Schemas
class CitationGenerateRequest(BaseModel):
    paper_id: str
    style: str = "IEEE"

class CitationResponse(BaseModel):
    id: str
    paper_id: str
    paper_title: str
    style: str
    formatted_text: str

# Gap Schemas
class GapFindingResponse(BaseModel):
    id: str
    project_id: str
    type: str
    title: str
    description: str
    supporting_paper_ids: List[str]
    confidence_score: float

class ResearchScoreResponse(BaseModel):
    project_id: str
    novelty: float
    evidence_strength: float
    gap_frequency: float
    research_trend: float
    impact: float
    feasibility: float
    total: float

# Roadmap Schemas
class RoadmapStepResponse(BaseModel):
    id: str
    step_order: int
    title: str
    description: Optional[str]
    level: str
    paper_ids: List[str]
    status: str

# Paper Comparison Schema
class PaperCompareRequest(BaseModel):
    paper_ids: List[str]

class PaperComparisonMatrix(BaseModel):
    papers: List[Dict[str, Any]]
    comparison_table: List[Dict[str, Any]]

# Literature Review Schema
class LitReviewGenerateRequest(BaseModel):
    paper_ids: List[str] = []
    title: Optional[str] = None
    group_by_theme: bool = True

class LitReviewResponse(BaseModel):
    id: str
    project_id: str
    title: str
    content_md: str
    theme_structure: Dict[str, Any]

# AI Citation Source Chunk
class SourceCitation(BaseModel):
    paper_id: str
    paper_title: str
    chunk_id: Optional[str] = None
    page_number: Optional[int] = 1
    snippet: str

# AI Mentor Message Schema
class MentorMessageRequest(BaseModel):
    message: str
    mode: str = "general"  # ask, teach, summarize, compare, gap, roadmap, lit_review, explain
    screen_context: str = "/concepts"

class MentorMessageResponse(BaseModel):
    answer: str
    citations: List[SourceCitation] = []
    suggested_mode: Optional[str] = None
