import hashlib
import hmac
import json
import base64
from datetime import datetime, timedelta
from typing import Optional, Union, Any
from app.core.config import settings

def get_password_hash(password: str) -> str:
    try:
        from passlib.context import CryptContext
        pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
        return pwd_context.hash(password)
    except Exception:
        # Fallback SHA256 hashing
        return hashlib.sha256((password + settings.JWT_SECRET).encode('utf-8')).hexdigest()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        from passlib.context import CryptContext
        pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
        return pwd_context.verify(plain_password, hashed_password)
    except Exception:
        return get_password_hash(plain_password) == hashed_password

def create_access_token(subject: Union[str, Any], expires_delta: Optional[timedelta] = None) -> str:
    try:
        from jose import jwt
        if expires_delta:
            expire = datetime.utcnow() + expires_delta
        else:
            expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        to_encode = {"exp": expire, "sub": str(subject)}
        return jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.ALGORITHM)
    except Exception:
        # Fallback HMAC-SHA256 Token
        header = base64.b64encode(json.dumps({"alg": "HS256", "typ": "JWT"}).encode()).decode()
        payload = base64.b64encode(json.dumps({"sub": str(subject), "exp": (datetime.utcnow() + timedelta(minutes=1440)).timestamp()}).encode()).decode()
        sig = hmac.new(settings.JWT_SECRET.encode(), f"{header}.{payload}".encode(), hashlib.sha256).hexdigest()
        return f"{header}.{payload}.{sig}"

def decode_token(token: str) -> Optional[dict]:
    try:
        from jose import jwt
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.ALGORITHM])
        return payload
    except Exception:
        try:
            parts = token.split('.')
            if len(parts) == 3:
                payload_data = base64.b64decode(parts[1] + "==").decode()
                return json.loads(payload_data)
        except Exception:
            pass
        return None
