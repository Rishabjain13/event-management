from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timezone
import uuid

from app.db.session import SessionLocal
from app.models.payment import Payment
from app.models.booking import Booking
from app.models.user import User
from app.dependencies.auth import role_required
from app.schemas.payment import PaymentCreate, PaymentResponse
from app.services.audit import log_action

router = APIRouter(prefix="/payments", tags=["Payments"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# USER makes payment for booking
@router.post("", response_model=PaymentResponse)
def make_payment(
    data: PaymentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["USER"]))
):

    booking = db.query(Booking).filter(
        Booking.id == data.booking_id,
        Booking.user_id == current_user.id
    ).first()

    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")

    # Prevent duplicate payment
    existing_payment = db.query(Payment).filter(
        Payment.booking_id == booking.id,
        Payment.payment_status == "SUCCESS"
    ).first()

    if existing_payment:
        raise HTTPException(status_code=400, detail="Already paid")

    # For now simulate price (later event.price field can be added)
    total_amount = booking.quantity * booking.event.price

    payment = Payment(
        booking_id=booking.id,
        amount=total_amount,
        payment_method=data.payment_method,
        payment_status="SUCCESS",
        transaction_id=str(uuid.uuid4()),
        paid_at=datetime.now(timezone.utc)
    )

    db.add(payment)
    db.commit()
    db.refresh(payment)
    log_action(db, current_user.id, f"Payment success for booking {booking.id}")
    
    return payment