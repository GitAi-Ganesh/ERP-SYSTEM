from fastapi import APIRouter

router = APIRouter()

@router.get("/dashboard")
async def admin_dashboard():
    return {"message": "Admin dashboard access - future protected route"}
