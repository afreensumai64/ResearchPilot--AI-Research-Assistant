from typing import List, Dict, Any, Optional
from app.core.config import settings
from app.services.embedding_service import EmbeddingService

class ChromaService:
    _client = None
    _in_memory_store: Dict[str, List[Dict[str, Any]]] = {}

    @classmethod
    def _get_client(cls):
        if cls._client is None:
            try:
                import chromadb
                # Connect to Chroma HTTP host or persistent local client
                cls._client = chromadb.PersistentClient(path="./chroma_db")
            except Exception as e:
                print(f"Notice: ChromaDB running in fallback in-memory mode ({e})")
                cls._client = False
        return cls._client

    @classmethod
    def add_chunks(cls, project_id: str, chunks: List[Dict[str, Any]]) -> bool:
        """
        chunks: List of dicts with keys: id, chunk_text, paper_id, page_number, paper_title
        """
        if not chunks:
            return True

        texts = [c["chunk_text"] for c in chunks]
        embeddings = EmbeddingService.embed_texts(texts)
        ids = [c["id"] for c in chunks]
        metadatas = [
            {
                "paper_id": c["paper_id"],
                "page_number": c["page_number"],
                "paper_title": c.get("paper_title", "Unknown Paper")
            }
            for c in chunks
        ]

        client = cls._get_client()
        if client and client is not False:
            try:
                collection = client.get_or_create_collection(name=f"project_{project_id}")
                collection.add(
                    ids=ids,
                    embeddings=embeddings,
                    documents=texts,
                    metadatas=metadatas
                )
                return True
            except Exception as e:
                print(f"ChromaDB add error: {e}")

        # Fallback in-memory vector store
        if project_id not in cls._in_memory_store:
            cls._in_memory_store[project_id] = []

        for i, doc in enumerate(texts):
            cls._in_memory_store[project_id].append({
                "id": ids[i],
                "document": doc,
                "embedding": embeddings[i],
                "metadata": metadatas[i]
            })
        return True

    @classmethod
    def query(cls, project_id: str, query_text: str, top_k: int = 5) -> List[Dict[str, Any]]:
        query_embedding = EmbeddingService.embed_texts([query_text])[0]
        results = []

        client = cls._get_client()
        if client and client is not False:
            try:
                collection = client.get_or_create_collection(name=f"project_{project_id}")
                res = collection.query(
                    query_embeddings=[query_embedding],
                    n_results=top_k
                )
                if res and res.get("documents") and len(res["documents"]) > 0:
                    docs = res["documents"][0]
                    metas = res["metadatas"][0] if res.get("metadatas") else []
                    ids = res["ids"][0] if res.get("ids") else []
                    
                    for i in range(len(docs)):
                        results.append({
                            "chunk_id": ids[i],
                            "snippet": docs[i],
                            "paper_id": metas[i].get("paper_id", "") if i < len(metas) else "",
                            "page_number": metas[i].get("page_number", 1) if i < len(metas) else 1,
                            "paper_title": metas[i].get("paper_title", "") if i < len(metas) else ""
                        })
                    return results
            except Exception as e:
                print(f"Chroma query notice: {e}")

        # Fallback in-memory search (cosine similarity)
        store = cls._in_memory_store.get(project_id, [])
        if not store:
            return []

        import numpy as np
        q_vec = np.array(query_embedding, dtype=np.float32)
        q_norm = np.linalg.norm(q_vec) + 1e-9

        scored = []
        for item in store:
            i_vec = np.array(item["embedding"], dtype=np.float32)
            i_norm = np.linalg.norm(i_vec) + 1e-9
            sim = float(np.dot(q_vec, i_vec) / (q_norm * i_norm))
            scored.append((sim, item))

        scored.sort(key=lambda x: x[0], reverse=True)
        top_items = scored[:top_k]

        for sim, item in top_items:
            results.append({
                "chunk_id": item["id"],
                "snippet": item["document"],
                "paper_id": item["metadata"]["paper_id"],
                "page_number": item["metadata"]["page_number"],
                "paper_title": item["metadata"]["paper_title"]
            })

        return results
