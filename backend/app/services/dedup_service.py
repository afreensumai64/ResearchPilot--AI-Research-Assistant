import hashlib
import re

class DedupService:
    @staticmethod
    def generate_hash(title: str, doi: str = "") -> str:
        clean_title = re.sub(r'[^a-zA-Z0-9]', '', title.lower())
        clean_doi = re.sub(r'[^a-zA-Z0-9]', '', (doi or "").lower())
        combined = f"{clean_title}_{clean_doi}"
        return hashlib.sha256(combined.encode('utf-8')).hexdigest()

    @staticmethod
    def is_duplicate(existing_hashes: list, new_hash: str) -> bool:
        return new_hash in existing_hashes
