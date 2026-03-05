from pydantic import BaseModel


class BookingCreate(BaseModel):
    event_id: int
    quantity: int


class BookingResponse(BaseModel):
    id: int
    event_id: int
    quantity: int
    status: str

    class Config:
        from_attributes = True