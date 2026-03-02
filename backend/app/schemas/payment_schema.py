from pydantic import BaseModel

class PaymentBase(BaseModel):
    amount: float
    currency: str = "USD"
    
class PaymentCreate(PaymentBase):
    pass

class PaymentResponse(PaymentBase):
    id: int
    status: str
    user_id: int

    class Config:
        from_attributes = True
