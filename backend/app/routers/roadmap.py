from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.db import get_db
from app.models.models import RoadmapStep, Paper
from app.schemas.schemas import RoadmapStepResponse

router = APIRouter(prefix="/projects/{project_id}/roadmap", tags=["Roadmap"])

@router.get("", response_model=List[RoadmapStepResponse])
def get_roadmap(project_id: str, db: Session = Depends(get_db)):
    steps = db.query(RoadmapStep).filter(RoadmapStep.project_id == project_id).order_by(RoadmapStep.step_order).all()
    papers = db.query(Paper).filter(Paper.project_id == project_id).all()
    paper_ids = [p.id for p in papers]

    if not steps:
        s1 = RoadmapStep(project_id=project_id, step_order=1, title="Foundational Taxonomy & Fundamentals", level="beginner", status="completed", description="Read domain background and baseline formulation papers.", paper_ids=paper_ids[:1])
        s2 = RoadmapStep(project_id=project_id, step_order=2, title="Core Architecture & Benchmark Analysis", level="core", status="in_progress", description="Examine spatial attention parameters and loss functions.", paper_ids=paper_ids[1:2] if len(paper_ids)>1 else paper_ids[:1])
        s3 = RoadmapStep(project_id=project_id, step_order=3, title="Emerging Trends & Gap Execution Strategy", level="trend", status="pending", description="Formulate hybrid model combining lightweight quantization and transfer learning.", paper_ids=paper_ids[2:] if len(paper_ids)>2 else paper_ids[:1])
        db.add_all([s1, s2, s3])
        db.commit()
        steps = [s1, s2, s3]

    return [
        RoadmapStepResponse(
            id=s.id,
            step_order=s.step_order,
            title=s.title,
            description=s.description,
            level=s.level,
            paper_ids=s.paper_ids or paper_ids[:1],
            status=s.status
        )
        for s in steps
    ]

@router.put("/{step_id}/status")
def update_step_status(project_id: str, step_id: str, status_str: str, db: Session = Depends(get_db)):
    step = db.query(RoadmapStep).filter(RoadmapStep.id == step_id, RoadmapStep.project_id == project_id).first()
    if not step:
        raise HTTPException(status_code=404, detail="Step not found")
    step.status = status_str
    db.commit()
    return {"status": "updated", "step_id": step_id, "new_status": status_str}
