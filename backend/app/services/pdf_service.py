import fitz  # PyMuPDF
import re
from typing import List, Dict, Any

class PDFService:
    @staticmethod
    def extract_text_with_pages(file_path: str) -> List[Dict[str, Any]]:
        """Extract text page by page from a PDF file."""
        pages_content = []
        try:
            doc = fitz.open(file_path)
            for page_num in range(len(doc)):
                page = doc[page_num]
                text = page.get_text("text")
                if text and len(text.strip()) > 0:
                    pages_content.append({
                        "page_number": page_num + 1,
                        "text": text.strip()
                    })
            doc.close()
        except Exception as e:
            print(f"Error reading PDF {file_path}: {e}")
        return pages_content

    @staticmethod
    def chunk_paper(pages_content: List[Dict[str, Any]], chunk_size: int = 600, overlap: int = 100) -> List[Dict[str, Any]]:
        """Chunk text into 500-1000 character overlapping windows while retaining page numbers."""
        chunks = []
        chunk_idx = 0

        for page in pages_content:
            page_num = page["page_number"]
            text = page["text"]
            
            # Clean text whitespace
            text = re.sub(r'\s+', ' ', text).strip()
            
            if not text:
                continue

            words = text.split(" ")
            start = 0
            
            while start < len(words):
                end = min(start + chunk_size, len(words))
                chunk_words = words[start:end]
                chunk_str = " ".join(chunk_words)

                if len(chunk_str.strip()) > 20:
                    chunks.append({
                        "chunk_index": chunk_idx,
                        "page_number": page_num,
                        "chunk_text": chunk_str
                    })
                    chunk_idx += 1

                if end == len(words):
                    break
                start += (chunk_size - overlap)

        return chunks
