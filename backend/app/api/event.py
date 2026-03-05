from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.db.session import SessionLocal
from app.models.event import Event
from app.models.user import User
from app.schemas.event import EventCreate, EventResponse
from app.dependencies.auth import role_required
from app.services.audit import log_action

router = APIRouter(prefix="/events", tags=["Events"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("", response_model=List[EventResponse])
def get_approved_events(
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    offset = (page - 1) * limit

    events = (
        db.query(Event)
        .filter(
            Event.status == "APPROVED",
            Event.is_deleted == False
        )
        .offset(offset)
        .limit(limit)
        .all()
    )

    return events

# ADMIN creates event
@router.post("", response_model=EventResponse)
def create_event(
    data: EventCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["ADMIN"]))
):
    new_event = Event(
        title=data.title,
        description=data.description,
        category=data.category,
        location=data.location,
        event_date=data.event_date,
        capacity=data.capacity,
        price=data.price,
        status="PENDING",
        created_by=current_user.id
    )

    db.add(new_event)
    db.commit()
    db.refresh(new_event)
    log_action(db, current_user.id, f"Created event {new_event.id}")

    return new_event

@router.get("/admin")
def admin_events(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["ADMIN"]))
):

    events = db.query(Event).filter(
        Event.created_by == current_user.id
    ).all()

    return events

@router.get("/pending")
def pending_events(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["SUPER_ADMIN"]))
):

    return db.query(Event).filter(
        Event.status == "PENDING"
    ).all()

# SUPER ADMIN approves event
@router.put("/{event_id}/approve")
def approve_event(
    event_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["SUPER_ADMIN"]))
):
    event = db.query(Event).filter(
        Event.id == event_id,
        Event.is_deleted == False
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    event.status = "APPROVED"
    db.commit()

    return {"message": "Event approved"}


# SUPER ADMIN rejects event
@router.put("/{event_id}/reject")
def reject_event(
    event_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["SUPER_ADMIN"]))
):
    event = db.query(Event).filter(
        Event.id == event_id,
        Event.is_deleted == False
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    event.status = "REJECTED"
    db.commit()

    return {"message": "Event rejected"}

@router.put("/{event_id}")
def update_event(
    event_id: int,
    data: EventCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["ADMIN"]))
):
    event = db.query(Event).filter(
        Event.id == event_id,
        Event.created_by == current_user.id
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    event.title = data.title
    event.description = data.description
    event.category = data.category
    event.location = data.location
    event.event_date = data.event_date
    event.capacity = data.capacity
    event.price = data.price

    db.commit()
    return {"message": "Event updated"}

@router.delete("/{event_id}")
def delete_event(
    event_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["ADMIN"]))
):
    event = db.query(Event).filter(
        Event.id == event_id,
        Event.created_by == current_user.id
    ).first()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    event.is_deleted = True
    db.commit()

    return {"message": "Event deleted"}
