from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.models.user import User
from app.models.role import Role
from app.core.config import settings
from app.core.security import hash_password


def create_owner():
    db: Session = SessionLocal()

    owner_role = db.query(Role).filter(Role.name == "OWNER").first()
    if not owner_role:
        db.close()
        return

    existing_owner = db.query(User).filter(
        User.email == settings.OWNER_EMAIL
    ).first()

    if existing_owner:
        db.close()
        return

    new_owner = User(
        name=settings.OWNER_NAME,
        email=settings.OWNER_EMAIL,
        password_hash=hash_password(settings.OWNER_PASSWORD),
        is_active=True,
        is_suspended=False,
        role_id=owner_role.id
    )

    db.add(new_owner)
    db.commit()
    db.close()