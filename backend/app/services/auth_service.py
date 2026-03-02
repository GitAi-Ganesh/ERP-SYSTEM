from app.schemas.user_schema import UserCreate
from jose import jwt
from datetime import datetime, timedelta, timezone

SECRET_KEY = "your-super-secret-key-goes-here-keep-it-safe"
ALGORITHM = "HS256"

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=30)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def register_user(user_in: UserCreate) -> dict:
    # Future: Hash password, save user to database
    return {
        "id": 1,
        "email": user_in.email,
        "role": "CUSTOMER",
        "is_active": True
    }

async def login_user(username: str) -> dict:
    role = "ADMIN" if "admin" in username.lower() else "CUSTOMER"
    token = create_access_token({"sub": username, "role": role})
    return {"access_token": token, "token_type": "bearer"}
