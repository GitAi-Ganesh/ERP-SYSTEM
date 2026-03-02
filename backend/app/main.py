from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import auth, admin, client
from app.database import engine, Base
from app.models import user, project, payment, enquiry

# Ensure tables are created
Base.metadata.create_all(bind=engine)

# Initialize FastAPI
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])
app.include_router(admin.router, prefix=f"{settings.API_V1_STR}/admin", tags=["admin"])
app.include_router(client.router, prefix=f"{settings.API_V1_STR}/customer", tags=["customer"])

# Root endpoint
@app.get("/", tags=["root"])
async def root():
    return {
        "message": f"Welcome to {settings.PROJECT_NAME}",
        "docs": "/docs",
        "redoc": "/redoc"
    }

# Health endpoint
@app.get("/health", tags=["health"])
async def health_check():
    return {
        "status": "healthy",
        "version": settings.VERSION
    }
@app.get("/db-name")
def check_db():
    return {"db_url": settings.DATABASE_URL}