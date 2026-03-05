from sqlalchemy.orm import Session
from app.models.user import User
from app.models.role import Role
from app.core.config import settings
from app.core.security import hash_password

DEFAULT_ROLES = ["OWNER", "SUPER_ADMIN", "ADMIN", "USER"]


def seed_roles(db: Session):
    existing_roles = db.query(Role.name).all()
    existing_roles = {role[0] for role in existing_roles}

    for role_name in DEFAULT_ROLES:
        if role_name not in existing_roles:
            new_role = Role(name=role_name)
            db.add(new_role)

    db.commit()

def seed_owner(db: Session):
    owner_email = settings.OWNER_EMAIL

    existing_owner = db.query(User).filter(User.email == owner_email).first()

    if existing_owner:
        return

    owner_role = db.query(Role).filter(Role.name == "OWNER").first()

    if not owner_role:
        return

    new_owner = User(
        name=settings.OWNER_NAME,
        email=settings.OWNER_EMAIL,
        password_hash=hash_password(settings.OWNER_PASSWORD),
        role_id=owner_role.id,
        is_active=True
    )

    db.add(new_owner)
    db.commit()    