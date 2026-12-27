import os
import shutil
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.db import get_db
from app.models.models import Paper, PaperChunk, Project
from app.schemas.schemas import PaperResponse, PaperFetchRequest
from app.services.pdf_service import PDFService
from app.services.dedup_service import DedupService
from app.services.research_api_service import ResearchAPIService

router = APIRouter(prefix="/projects/{project_id}/papers", tags=["Papers"])

UPLOAD_DIR = "./uploaded_papers"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.get("", response_model=List[PaperResponse])
def list_papers(project_id: str, db: Session = Depends(get_db)):
    papers = db.query(Paper).filter(Paper.project_id == project_id).all()
    res = []
    for p in papers:
        chunk_count = db.query(PaperChunk).filter(PaperChunk.paper_id == p.id).count()
        res.append(PaperResponse(
            id=p.id,
            project_id=p.project_id,
            title=p.title,
            authors=p.authors or [],
            year=p.year,
            source=p.source,
            file_path=p.file_path,
            doi=p.doi,
            added_via=p.added_via,
            chunk_count=chunk_count
        ))
    return res

@router.post("/upload", response_model=PaperResponse)
async def upload_paper(
    project_id: str,
    file: UploadFile = File(...),
    title: Optional[str] = Form(None),
    authors: Optional[str] = Form(None),
    year: Optional[int] = Form(2024),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    file_title = title or file.filename.rsplit('.', 1)[0].replace('_', ' ').replace('-', ' ').title()
    dedup_hash = DedupService.generate_hash(file_title)

    # Check for duplicates
    existing = db.query(Paper).filter(Paper.project_id == project_id, Paper.dedup_hash == dedup_hash).first()
    if existing:
        return PaperResponse(
            id=existing.id, project_id=existing.project_id, title=existing.title,
            authors=existing.authors or [], year=existing.year, source=existing.source,
            file_path=existing.file_path, doi=existing.doi, added_via=existing.added_via, chunk_count=0
        )

    saved_path = os.path.join(UPLOAD_DIR, f"{project_id}_{file.filename}")
    with open(saved_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    author_list = [a.strip() for a in authors.split(",")] if authors else ["Uploaded Author"]

    paper = Paper(
        project_id=project_id,
        title=file_title,
        authors=author_list,
        year=year,
        source="PDF Upload",
        file_path=saved_path,
        added_via="upload",
        dedup_hash=dedup_hash
    )
    db.add(paper)
    db.commit()
    db.refresh(paper)

    # Process PDF Text & Chunking
    pages = PDFService.extract_text_with_pages(saved_path)
    chunks = PDFService.chunk_paper(pages)
    
    for c in chunks:
        p_chunk = PaperChunk(
            paper_id=paper.id,
            chunk_text=c["chunk_text"],
            chunk_index=c["chunk_index"],
            page_number=c["page_number"]
        )
        db.add(p_chunk)

    db.commit()

    return PaperResponse(
        id=paper.id,
        project_id=paper.project_id,
        title=paper.title,
        authors=paper.authors,
        year=paper.year,
        source=paper.source,
        file_path=paper.file_path,
        doi=paper.doi,
        added_via=paper.added_via,
        chunk_count=len(chunks)
    )

@router.post("/fetch", response_model=List[PaperResponse])
async def fetch_papers(project_id: str, fetch_req: PaperFetchRequest, db: Session = Depends(get_db)):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    fetched = await ResearchAPIService.fetch_papers(fetch_req.query, fetch_req.source, fetch_req.max_results)
    res = []

    for item in fetched:
        dedup_hash = DedupService.generate_hash(item["title"], item.get("doi", ""))
        existing = db.query(Paper).filter(Paper.project_id == project_id, Paper.dedup_hash == dedup_hash).first()
        if existing:
            res.append(PaperResponse(
                id=existing.id, project_id=existing.project_id, title=existing.title,
                authors=existing.authors or [], year=existing.year, source=existing.source,
                file_path=existing.file_path, doi=existing.doi, added_via=existing.added_via, chunk_count=0
            ))
            continue

        paper = Paper(
            project_id=project_id,
            title=item["title"],
            authors=item.get("authors", []),
            year=item.get("year", 2024),
            source=item.get("source", fetch_req.source),
            doi=item.get("doi", ""),
            added_via="api_fetch",
            dedup_hash=dedup_hash
        )
        db.add(paper)
        db.commit()
        db.refresh(paper)

        # Abstract/Intro chunk
        abstract_text = item.get("abstract") or f"Abstract for {item['title']}. Evaluates key methods and metrics."
        chunk = PaperChunk(
            paper_id=paper.id,
            chunk_text=f"Title: {item['title']}. Abstract: {abstract_text}",
            chunk_index=0,
            page_number=1
        )
        db.add(chunk)
        db.commit()

        res.append(PaperResponse(
            id=paper.id, project_id=paper.project_id, title=paper.title,
            authors=paper.authors, year=paper.year, source=paper.source,
            file_path=paper.file_path, doi=paper.doi, added_via=paper.added_via, chunk_count=1
        ))

    return res
