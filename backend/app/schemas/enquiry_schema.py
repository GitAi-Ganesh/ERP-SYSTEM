from pydantic import BaseModel

class EnquiryBase(BaseModel):
    name: str
    email: str
    message: str

class EnquiryCreate(EnquiryBase):
    pass

class EnquiryResponse(EnquiryBase):
    id: int

    class Config:
        from_attributes = True
