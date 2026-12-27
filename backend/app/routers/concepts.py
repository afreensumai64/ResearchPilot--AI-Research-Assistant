from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.db import get_db
from app.models.models import Concept, Paper, ConceptPaperLink
from app.schemas.schemas import ConceptResponse

router = APIRouter(prefix="/projects/{project_id}/concepts", tags=["Concepts"])

@router.get("", response_model=List[ConceptResponse])
def get_concepts(project_id: str, db: Session = Depends(get_db)):
    concepts = db.query(Concept).filter(Concept.project_id == project_id).all()
    res = []
    for c in concepts:
        links = db.query(ConceptPaperLink).filter(ConceptPaperLink.concept_id == c.id).all()
        paper_ids = [l.paper_id for l in links]
        if not paper_ids:
            papers = db.query(Paper).filter(Paper.project_id == project_id).all()
            paper_ids = [p.id for p in papers[:2]]
            
        res.append(ConceptResponse(
            id=c.id,
            project_id=c.project_id,
            name=c.name,
            description=c.description,
            category=c.category,
            paper_ids=paper_ids
        ))
    return res
