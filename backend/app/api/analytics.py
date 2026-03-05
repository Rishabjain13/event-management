from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.db.session import SessionLocal
from app.models.user import User
from app.models.event import Event
from app.models.booking import Booking
from app.models.payment import Payment
from app.dependencies.auth import role_required


router = APIRouter(prefix="/analytics", tags=["Analytics"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# OWNER - Full Platform Analytics
@router.get("/platform")
def platform_analytics(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["OWNER"]))
):

    total_users = db.query(func.count(User.id)).scalar()
    total_events = db.query(func.count(Event.id)).scalar()
    total_bookings = db.query(func.count(Booking.id)).scalar()

    total_revenue = db.query(
        func.coalesce(func.sum(Payment.amount), 0)
    ).filter(Payment.payment_status == "SUCCESS").scalar()

    return {
        "total_users": total_users,
        "total_events": total_events,
        "total_bookings": total_bookings,
        "total_revenue": total_revenue
    }

# SUPER_ADMIN - System Overview
@router.get("/overview")
def system_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["SUPER_ADMIN"]))
):

    approved_events = db.query(func.count(Event.id)).filter(
        Event.status == "APPROVED"
    ).scalar()

    pending_events = db.query(func.count(Event.id)).filter(
        Event.status == "PENDING"
    ).scalar()

    total_bookings = db.query(func.count(Booking.id)).scalar()

    return {
        "approved_events": approved_events,
        "pending_events": pending_events,
        "total_bookings": total_bookings
    }

# ADMIN - Event Revenue Report
@router.get("/event/{event_id}")
def event_report(
    event_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["ADMIN"]))
):

    event = db.query(Event).filter(
        Event.id == event_id,
        Event.created_by == current_user.id
    ).first()

    if not event:
        return {"error": "Event not found"}

    total_tickets = db.query(
        func.coalesce(func.sum(Booking.quantity), 0)
    ).filter(Booking.event_id == event_id).scalar()

    total_revenue = db.query(
        func.coalesce(func.sum(Payment.amount), 0)
    ).join(Booking).filter(
        Booking.event_id == event_id,
        Payment.payment_status == "SUCCESS"
    ).scalar()

    return {
        "event_id": event_id,
        "total_tickets_sold": total_tickets,
        "total_revenue": total_revenue
    }