from typing import List
import numpy as np

class EmbeddingService:
    _model = None

    @classmethod
    def _get_model(cls):
        if cls._model is None:
            try:
                from sentence_transformers import SentenceTransformer
                cls._model = SentenceTransformer("all-MiniLM-L6-v2")
            except Exception as e:
                print(f"Notice: SentenceTransformer fallback mode active ({e})")
                cls._model = False
        return cls._model

    @classmethod
    def embed_texts(cls, texts: List[str]) -> List[List[float]]:
        model = cls._get_model()
        if model and model is not False:
            embeddings = model.encode(texts, show_progress_bar=False)
            return embeddings.tolist()
        
        # Fallback local pseudo-embedding (384 dimensions) for zero-dependency offline resilience
        results = []
        for text in texts:
            vec = np.zeros(384, dtype=np.float32)
            words = text.lower().split()
            for i, w in enumerate(words[:50]):
                idx = abs(hash(w)) % 384
                vec[idx] += 1.0
            norm = np.linalg.norm(vec)
            if norm > 0:
                vec = vec / norm
            results.append(vec.tolist())
        return results
