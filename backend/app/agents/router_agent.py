from typing import Dict, Any
from app.services.llm_provider import LLMProvider

class RouterAgent:
    @staticmethod
    def classify_intent(message: str, screen_context: str, selected_mode: str = "general") -> str:
        # If explicit mode is selected in UI (other than general/ask), respect it
        if selected_mode and selected_mode not in ["general", "ask"]:
            return selected_mode

        # Screen-context biased classification rules
        ctx = (screen_context or "").lower()
        msg = message.lower()

        if "/gaps" in ctx or "gap" in msg or "limitation" in msg:
            return "gap"
        elif "/graph" in ctx or "concept" in msg or "explain" in msg:
            return "teach" if "teach" in msg or "what is" in msg else "explain"
        elif "/roadmap" in ctx or "roadmap" in msg or "path" in msg or "where to start" in msg:
            return "roadmap"
        elif "/compare" in ctx or "compare" in msg or "versus" in msg or "vs" in msg:
            return "compare"
        elif "/citations" in ctx or "citation" in msg or "reference" in msg or "ieee" in msg:
            return "citation"
        elif "/dashboard" in ctx or "summary" in msg or "summarize" in msg:
            return "summarize"

        # Ask LLM for classification as fallback
        prompt = f"Screen context: {screen_context}\nUser question: {message}\nReturn ONLY one word mode: [teach, research, citation, gap, roadmap, compare, lit_review, summarize]"
        system_instruction = "You are the Router Agent for ResearchPilot. Classify the user query into one mode token."
        mode = LLMProvider.generate_response(prompt, system_instruction, temperature=0.1).strip().lower()
        
        valid_modes = ["teach", "research", "citation", "gap", "roadmap", "compare", "lit_review", "summarize", "explain"]
        for v in valid_modes:
            if v in mode:
                return v
        return "research"
