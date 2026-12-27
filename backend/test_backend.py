import sys
import os

# Add backend directory to sys.path
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from app.core.config import settings
from app.core.db import engine, Base, SessionLocal
from app.models.models import User, Project, Paper, Concept, GapFinding, ResearchScore
from app.agents.router_agent import RouterAgent
from app.agents.specialist_agents import TeachingAgent, ResearchAgent, GapAgent
from app.services.embedding_service import EmbeddingService
from app.services.chroma_service import ChromaService

def test_all():
    print("1. Initializing DB Schema...")
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    print("   [OK] Database initialized successfully.")

    print("2. Testing Local Sentence Embeddings...")
    embeddings = EmbeddingService.embed_texts(["Test paper query"])
    print(f"   [OK] Generated embedding vector shape: {len(embeddings)}x{len(embeddings[0])}")

    print("3. Testing Chroma Vector Store Query...")
    ChromaService.add_chunks("test-proj", [{
        "id": "c1", "paper_id": "p1", "page_number": 1, "paper_title": "Attention Paper",
        "chunk_text": "Multi-head attention improves spatial representation learning."
    }])
    q_res = ChromaService.query("test-proj", "attention mechanism")
    print(f"   [OK] Chroma retrieved {len(q_res)} chunks.")

    print("4. Testing Router Agent intent classification...")
    mode1 = RouterAgent.classify_intent("Explain spatial attention simply", "/concepts")
    mode2 = RouterAgent.classify_intent("What are the main limitations?", "/gaps")
    print(f"   [OK] Router modes: '{mode1}', '{mode2}'")

    print("5. Testing Specialist Agents contract...")
    teach_res = TeachingAgent.run("test-proj", "Explain spatial attention", q_res)
    assert "answer" in teach_res and "citations" in teach_res
    print(f"   [OK] Teaching Agent returned answer and {len(teach_res['citations'])} citation chips.")

    print("\n[OK] ALL BACKEND VERIFICATIONS PASSED CLEANLY!")

if __name__ == "__main__":
    test_all()
