from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.session import SessionLocal
from app.models.booking import Booking
from app.models.event import Event
from app.models.user import User
from app.schemas.booking import BookingCreate, BookingResponse
from app.dependencies.auth import role_required


router = APIRouter(prefix="/bookings", tags=["Bookings"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/all")
def view_all_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["SUPER_ADMIN"]))
):
    return db.query(Booking).all()

# USER books ticket
@router.post("", response_model=BookingResponse)
def create_booking(
    data: BookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["USER"]))
):

    event = db.query(Event).filter(
        Event.id == data.event_id,
        Event.status == "APPROVED"
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not available")

    if data.quantity <= 0:
        raise HTTPException(status_code=400, detail="Invalid quantity")

    # Calculate total booked seats
    total_booked = (
        db.query(Booking)
        .filter(Booking.event_id == event.id)
        .with_entities(Booking.quantity)
        .all()
    )

    booked_sum = sum(q[0] for q in total_booked)

    if booked_sum + data.quantity > event.capacity:
        raise HTTPException(status_code=400, detail="Not enough seats available")

    booking = Booking(
        user_id=current_user.id,
        event_id=event.id,
        quantity=data.quantity
    )

    db.add(booking)
    db.commit()
    db.refresh(booking)

    return booking


# USER view own bookings
@router.get("/my", response_model=List[BookingResponse])
def my_bookings(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["USER"]))
):
    return db.query(Booking).filter(
        Booking.user_id == current_user.id
    ).all()


# ADMIN view bookings for their events
@router.get("/event/{event_id}")
def view_event_bookings(
    event_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["ADMIN"]))
):
    event = db.query(Event).filter(Event.id == event_id).first()

    if not event or event.created_by != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    return db.query(Booking).filter(Booking.event_id == event_id).all()