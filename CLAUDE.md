# CLAUDE.md — ResearchPilot

## Project
AI-powered research strategy platform. Ingests papers, builds a knowledge graph,
detects research gaps, and provides a multi-mode "AI Mentor" (docked panel present
on every screen, per the router+specialist agent pattern in ARCHITECTURE.md §4).

## Stack
- Frontend: Next.js 14 (App Router), TypeScript, Tailwind CSS (Light Theme UI), React Flow, Recharts
- Backend: FastAPI (Python 3.11), LangGraph for agent orchestration
- LLM: Gemini API (primary), with local fallback handler
- Embeddings: Sentence-Transformers (all-MiniLM-L6-v2), local, no per-call API cost
- DBs: PostgreSQL (relational/metadata/graph edges with SQLite fallback), ChromaDB (vectors)
- Async: Celery + Redis for ingestion/embedding/gap-detection
- PDF parsing: PyMuPDF (fitz)

## Non-negotiable behaviors
1. Every AI Mentor response MUST return `{answer, citations[]}` — never plain text.
   citations include paper_id, chunk_id, page_number, snippet so frontend can highlight source PDF.
2. The Research Agent answers ONLY from uploaded/fetched papers.
3. Router Agent reads `screen_context` from every WS message to bias intent classification.
4. All paper ingestion, embedding, and gap detection run as background tasks with polling.
5. Research Potential Score is a weighted sum (Novelty 35%, Evidence 20%, Gap Freq 15%, Trend 10%, Impact 10%, Feasibility 10%).
6. Deduplicate papers on ingestion via title+DOI fuzzy match before creating a new `papers` row.
7. Local Sentence-Transformers embeddings only for ingestion efficiency.
8. UI must maintain a clean, crisp, modern Light Theme across all components and screens.

## Commands
- `docker-compose up -d postgres redis chroma`
- `cd backend && uvicorn app.main:app --reload`
- `cd backend && celery -A app.tasks.celery_app worker --loglevel=info`
- `cd frontend && npm run dev`
