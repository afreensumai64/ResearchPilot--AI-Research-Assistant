from sqlalchemy import Column, String, Integer, Float, Text, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.core.db import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    projects = relationship("Project", back_populates="user", cascade="all, delete-orphan")

class Project(Base):
    __tablename__ = "projects"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    domain = Column(String, nullable=False)
    keywords = Column(JSON, default=list)
    objective = Column(Text, nullable=True)
    status = Column(String, default="created")  # created, processing, ready, error
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="projects")
    papers = relationship("Paper", back_populates="project", cascade="all, delete-orphan")
    concepts = relationship("Concept", back_populates="project", cascade="all, delete-orphan")
    graph_edges = relationship("GraphEdge", back_populates="project", cascade="all, delete-orphan")
    gap_findings = relationship("GapFinding", back_populates="project", cascade="all, delete-orphan")
    research_score = relationship("ResearchScore", back_populates="project", uselist=False, cascade="all, delete-orphan")
    roadmap_steps = relationship("RoadmapStep", back_populates="project", cascade="all, delete-orphan")
    chat_messages = relationship("ChatMessage", back_populates="project", cascade="all, delete-orphan")
    lit_reviews = relationship("LiteratureReview", back_populates="project", cascade="all, delete-orphan")

class Paper(Base):
    __tablename__ = "papers"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    title = Column(String, nullable=False)
    authors = Column(JSON, default=list)
    year = Column(Integer, nullable=True)
    source = Column(String, nullable=True)  # arXiv, Semantic Scholar, Upload, etc.
    file_path = Column(String, nullable=True)
    doi = Column(String, nullable=True)
    added_via = Column(String, default="upload")
    dedup_hash = Column(String, nullable=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    project = relationship("Project", back_populates="papers")
    chunks = relationship("PaperChunk", back_populates="paper", cascade="all, delete-orphan")
    citations = relationship("Citation", back_populates="paper", cascade="all, delete-orphan")

class PaperChunk(Base):
    __tablename__ = "paper_chunks"

    id = Column(String, primary_key=True, default=generate_uuid)
    paper_id = Column(String, ForeignKey("papers.id"), nullable=False)
    chunk_text = Column(Text, nullable=False)
    chunk_index = Column(Integer, nullable=False)
    page_number = Column(Integer, default=1)
    embedding_id = Column(String, nullable=True)

    paper = relationship("Paper", back_populates="chunks")

class Concept(Base):
    __tablename__ = "concepts"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String, default="concept")  # concept, method, dataset, topic

    project = relationship("Project", back_populates="concepts")
    paper_links = relationship("ConceptPaperLink", back_populates="concept", cascade="all, delete-orphan")

class ConceptPaperLink(Base):
    __tablename__ = "concept_paper_links"

    id = Column(String, primary_key=True, default=generate_uuid)
    concept_id = Column(String, ForeignKey("concepts.id"), nullable=False)
    paper_id = Column(String, ForeignKey("papers.id"), nullable=False)
    relevance_score = Column(Float, default=1.0)

    concept = relationship("Concept", back_populates="paper_links")

class GraphEdge(Base):
    __tablename__ = "graph_edges"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    source_node_id = Column(String, nullable=False)
    source_type = Column(String, nullable=False)  # paper, concept, method, dataset, author
    target_node_id = Column(String, nullable=False)
    target_type = Column(String, nullable=False)
    relation = Column(String, nullable=False)  # uses, applies_to, cites, evaluates_on, authored_by

    project = relationship("Project", back_populates="graph_edges")

class Citation(Base):
    __tablename__ = "citations"

    id = Column(String, primary_key=True, default=generate_uuid)
    paper_id = Column(String, ForeignKey("papers.id"), nullable=False)
    style = Column(String, nullable=False)  # IEEE, APA, MLA, Chicago, Harvard
    formatted_text = Column(Text, nullable=False)

    paper = relationship("Paper", back_populates="citations")

class GapFinding(Base):
    __tablename__ = "gap_findings"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    type = Column(String, nullable=False)  # limitation, emerging_topic, missing_combination
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    supporting_paper_ids = Column(JSON, default=list)
    confidence_score = Column(Float, default=0.85)

    project = relationship("Project", back_populates="gap_findings")

class ResearchScore(Base):
    __tablename__ = "research_scores"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    novelty = Column(Float, default=75.0)
    evidence_strength = Column(Float, default=80.0)
    gap_frequency = Column(Float, default=70.0)
    research_trend = Column(Float, default=85.0)
    impact = Column(Float, default=80.0)
    feasibility = Column(Float, default=90.0)
    total = Column(Float, default=79.5)

    project = relationship("Project", back_populates="research_score")

class RoadmapStep(Base):
    __tablename__ = "roadmap_steps"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    step_order = Column(Integer, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    level = Column(String, default="beginner")  # beginner, core, trend
    paper_ids = Column(JSON, default=list)
    status = Column(String, default="pending")  # pending, in_progress, completed

    project = relationship("Project", back_populates="roadmap_steps")

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    user_id = Column(String, nullable=True)
    role = Column(String, nullable=False)  # user, assistant
    mode = Column(String, default="general")  # ask, teach, summarize, compare, gap, roadmap, lit_review, explain
    content = Column(Text, nullable=False)
    citations_json = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)

    project = relationship("Project", back_populates="chat_messages")

class LiteratureReview(Base):
    __tablename__ = "literature_reviews"

    id = Column(String, primary_key=True, default=generate_uuid)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    title = Column(String, nullable=False)
    content_md = Column(Text, nullable=False)
    theme_structure_json = Column(JSON, default=dict)
    exported_at = Column(DateTime, default=datetime.utcnow)

    project = relationship("Project", back_populates="lit_reviews")
