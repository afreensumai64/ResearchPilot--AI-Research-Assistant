from typing import List, Dict, Any

class GraphService:
    @staticmethod
    def build_graph_structure(papers: List[Dict[str, Any]], concepts: List[Dict[str, Any]]) -> Dict[str, List[Any]]:
        nodes = []
        edges = []

        # Add Paper Nodes
        for p in papers:
            p_id = p["id"]
            nodes.append({
                "id": f"paper_{p_id}",
                "label": p["title"],
                "type": "paper",
                "data": {
                    "year": p.get("year", 2024),
                    "authors": p.get("authors", []),
                    "source": p.get("source", "Upload")
                }
            })

            # Author Nodes & Authored_by Edges
            for author in (p.get("authors") or [])[:2]:
                auth_id = f"author_{hash(author) % 100000}"
                nodes.append({
                    "id": auth_id,
                    "label": author,
                    "type": "author",
                    "data": {"role": "Researcher"}
                })
                edges.append({
                    "id": f"edge_{auth_id}_{p_id}",
                    "source": auth_id,
                    "target": f"paper_{p_id}",
                    "label": "authored",
                    "relation": "authored_by"
                })

        # Add Concept / Method / Dataset Nodes
        for c in concepts:
            c_id = c["id"]
            c_type = c.get("category", "concept")
            nodes.append({
                "id": f"concept_{c_id}",
                "label": c["name"],
                "type": c_type,
                "data": {
                    "description": c.get("description", ""),
                    "category": c_type
                }
            })

            # Connect concept to associated papers
            for p_id in c.get("paper_ids", []):
                rel = "applies_to" if c_type == "method" else ("evaluates_on" if c_type == "dataset" else "uses")
                edges.append({
                    "id": f"edge_paper_{p_id}_concept_{c_id}",
                    "source": f"paper_{p_id}",
                    "target": f"concept_{c_id}",
                    "label": rel,
                    "relation": rel
                })

        # Remove duplicate node IDs
        seen_nodes = set()
        unique_nodes = []
        for n in nodes:
            if n["id"] not in seen_nodes:
                seen_nodes.add(n["id"])
                unique_nodes.append(n)

        # Remove duplicate edge IDs
        seen_edges = set()
        unique_edges = []
        for e in edges:
            if e["id"] not in seen_edges:
                seen_edges.add(e["id"])
                unique_edges.append(e)

        return {"nodes": unique_nodes, "edges": unique_edges}
