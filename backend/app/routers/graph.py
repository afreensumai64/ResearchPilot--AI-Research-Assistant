from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.models import Paper, Concept, Project
from app.schemas.schemas import KnowledgeGraphResponse
from app.services.graph_service import GraphService

router = APIRouter(prefix="/projects/{project_id}/graph", tags=["Knowledge Graph"])

@router.get("", response_model=KnowledgeGraphResponse)
def get_knowledge_graph(project_id: str, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    papers = db.query(Paper).filter(Paper.project_id == project_id).all()
    concepts = db.query(Concept).filter(Concept.project_id == project_id).all()

    paper_dicts = [{"id": p.id, "title": p.title, "authors": p.authors, "year": p.year, "source": p.source} for p in papers]
    concept_dicts = [{"id": c.id, "name": c.name, "description": c.description, "category": c.category, "paper_ids": [p.id for p in papers[:2]]} for c in concepts]

    graph_data = GraphService.build_graph_structure(paper_dicts, concept_dicts)
    return graph_data
