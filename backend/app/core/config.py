import os
from dataclasses import dataclass
from dotenv import load_dotenv

# Find .env in project root or current working dir
env_path_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.env"))
env_path_local = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../.env"))

if os.path.exists(env_path_root):
    load_dotenv(env_path_root)
elif os.path.exists(env_path_local):
    load_dotenv(env_path_local)
else:
    load_dotenv()

@dataclass
class Settings:
    PROJECT_NAME: str = "ResearchPilot"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./researchpilot.db")
    SQLITE_FALLBACK_URL: str = os.getenv("SQLITE_FALLBACK_URL", "sqlite:///./researchpilot.db")
    
    # Redis & Chroma
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379/0")
    CHROMA_HOST: str = os.getenv("CHROMA_HOST", "localhost")
    CHROMA_PORT: int = int(os.getenv("CHROMA_PORT", "8000"))
    
    # Gemini API Key (support both GEMINI_API_KEY and GOOGLE_API_KEY)
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY") or ""
    
    # Security
    JWT_SECRET: str = os.getenv("JWT_SECRET", "researchpilot_super_secret_jwt_key_2026_change_in_prod")
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))
    
    # Research Potential Score Weights (must sum to 1.0 / 100%)
    SCORE_WEIGHT_NOVELTY: float = 0.35
    SCORE_WEIGHT_EVIDENCE_STRENGTH: float = 0.20
    SCORE_WEIGHT_GAP_FREQUENCY: float = 0.15
    SCORE_WEIGHT_RESEARCH_TREND: float = 0.10
    SCORE_WEIGHT_IMPACT: float = 0.10
    SCORE_WEIGHT_FEASIBILITY: float = 0.10

settings = Settings()
