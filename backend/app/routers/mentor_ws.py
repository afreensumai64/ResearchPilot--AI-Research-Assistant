import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.models import ChatMessage, Paper, Project
from app.schemas.schemas import MentorMessageRequest, MentorMessageResponse
from app.services.chroma_service import ChromaService
from app.agents.router_agent import RouterAgent
from app.agents.specialist_agents import (
    TeachingAgent, ResearchAgent, CitationAgent, GapAgent,
    RoadmapAgent, ComparisonAgent, LiteratureReviewAgent, LearningProgressAgent
)

router = APIRouter(prefix="", tags=["AI Mentor WS & REST"])

@router.websocket("/ws/mentor/{project_id}")
async def mentor_websocket_endpoint(websocket: WebSocket, project_id: str):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            payload = json.loads(data)
            
            message = payload.get("message", "")
            mode = payload.get("mode", "general")
            screen_context = payload.get("screen_context", "/concepts")

            # Route intent
            detected_mode = RouterAgent.classify_intent(message, screen_context, mode)

            # RAG Retrieval from ChromaDB
            retrieved_chunks = ChromaService.query(project_id, message, top_k=5)

            # Dispatch to Specialist Agent
            result = dispatch_to_agent(project_id, detected_mode, message, retrieved_chunks)

            # Stream result back over WebSocket
            response_payload = {
                "answer": result["answer"],
                "citations": result["citations"],
                "detected_mode": detected_mode,
                "project_id": project_id
            }
            await websocket.send_text(json.dumps(response_payload))

    except WebSocketDisconnect:
        print(f"WebSocket disconnected for project {project_id}")
    except Exception as e:
        print(f"WebSocket error: {e}")

@router.post("/api/v1/mentor/chat/{project_id}", response_model=MentorMessageResponse)
def mentor_chat_rest(project_id: str, req: MentorMessageRequest, db: Session = Depends(get_db)):
    detected_mode = RouterAgent.classify_intent(req.message, req.screen_context, req.mode)
    retrieved_chunks = ChromaService.query(project_id, req.message, top_k=5)
    
    result = dispatch_to_agent(project_id, detected_mode, req.message, retrieved_chunks)

    # Save chat message log
    msg_user = ChatMessage(project_id=project_id, role="user", mode=detected_mode, content=req.message)
    msg_bot = ChatMessage(project_id=project_id, role="assistant", mode=detected_mode, content=result["answer"], citations_json=result["citations"])
    db.add_all([msg_user, msg_bot])
    db.commit()

    return MentorMessageResponse(
        answer=result["answer"],
        citations=result["citations"],
        suggested_mode=detected_mode
    )

def dispatch_to_agent(project_id: str, mode: str, message: str, chunks: list) -> dict:
    if mode == "teach":
        return TeachingAgent.run(project_id, message, chunks)
    elif mode == "gap":
        return GapAgent.run(project_id, message, chunks)
    elif mode == "roadmap":
        return RoadmapAgent.run(project_id, message, chunks)
    elif mode == "compare":
        return ComparisonAgent.run(project_id, message, chunks)
    elif mode == "citation":
        return CitationAgent.run(project_id, message, chunks)
    elif mode == "lit_review":
        return LiteratureReviewAgent.run(project_id, message, chunks)
    elif mode == "summarize":
        return ResearchAgent.run(project_id, f"Summarize papers for: {message}", chunks)
    else:
        return ResearchAgent.run(project_id, message, chunks)
