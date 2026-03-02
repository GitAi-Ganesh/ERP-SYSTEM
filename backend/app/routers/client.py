from fastapi import APIRouter

router = APIRouter()

@router.get("/profile")
async def customer_profile():
    return {"message": "Customer profile access - future protected route"}
