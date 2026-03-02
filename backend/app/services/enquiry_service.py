from app.schemas.enquiry_schema import EnquiryCreate

async def create_enquiry(enquiry_in: EnquiryCreate) -> dict:
    # Future: Save enquiry to database
    return {
        "id": 1,
        "name": enquiry_in.name,
        "email": enquiry_in.email,
        "message": enquiry_in.message
    }
