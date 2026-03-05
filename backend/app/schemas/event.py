from pydantic import BaseModel
from datetime import datetime


class EventCreate(BaseModel):
    title: str
    description: str
    category: str
    location: str
    event_date: datetime
    capacity: int
    price: int


class EventResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    location: str
    event_date: datetime
    capacity: int
    status: str
    price: int

    class Config:
        from_attributes = True