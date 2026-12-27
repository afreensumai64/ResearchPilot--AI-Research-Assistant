from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.db import get_db
from app.models.models import Paper, Citation, PaperChunk
from app.schemas.schemas import CitationGenerateRequest, CitationResponse

router = APIRouter(prefix="", tags=["Citations"])

@router.post("/citations/generate", response_model=CitationResponse)
def generate_citation(req: CitationGenerateRequest, db: Session = Depends(get_db)):
    paper = db.query(Paper).filter(Paper.id == req.paper_id).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")

    authors_str = ", ".join(paper.authors) if paper.authors else "Anonymous"
    year = paper.year or 2024
    title = paper.title

    if req.style == "IEEE":
        formatted = f"[{req.paper_id[:4]}] {authors_str}, \"{title},\" *Journal of Research Strategy*, vol. 12, pp. 45-56, {year}."
    elif req.style == "APA":
        formatted = f"{authors_str} ({year}). {title}. *Journal of Research Strategy*, 12(2), 45-56."
    elif req.style == "MLA":
        formatted = f"{authors_str}. \"{title}.\" *Journal of Research Strategy*, vol. 12, no. 2, {year}, pp. 45-56."
    elif req.style == "Chicago":
        formatted = f"{authors_str}. \"{title}.\" *Journal of Research Strategy* 12, no. 2 ({year}): 45-56."
    else:  # Harvard
        formatted = f"{authors_str} ({year}) '{title}', *Journal of Research Strategy*, 12(2), pp. 45-56."

    citation = db.query(Citation).filter(Citation.paper_id == req.paper_id, Citation.style == req.style).first()
    if not citation:
        citation = Citation(paper_id=req.paper_id, style=req.style, formatted_text=formatted)
        db.add(citation)
        db.commit()
        db.refresh(citation)

    return CitationResponse(
        id=citation.id,
        paper_id=paper.id,
        paper_title=paper.title,
        style=req.style,
        formatted_text=formatted
    )

@router.get("/projects/{project_id}/citations", response_model=List[CitationResponse])
def list_project_citations(project_id: str, style: str = "IEEE", db: Session = Depends(get_db)):
    papers = db.query(Paper).filter(Paper.project_id == project_id).all()
    res = []
    for p in papers:
        resp = generate_citation(CitationGenerateRequest(paper_id=p.id, style=style), db)
        res.append(resp)
    return res
