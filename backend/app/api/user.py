from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import SessionLocal
from app.models.user import User
from app.models.role import Role
from app.schemas.user import UserCreate, UserResponse
from app.dependencies.auth import role_required
from app.core.security import hash_password


router = APIRouter(prefix="/users", tags=["Users"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# 1️⃣ USER Self Registration
@router.post("/register", response_model=UserResponse)
def register_user(data: UserCreate, db: Session = Depends(get_db)):

    existing_user = db.query(User).filter(User.email == data.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_role = db.query(Role).filter(Role.name == "USER").first()

    new_user = User(
        name=data.name,
        email=data.email,
        password_hash=hash_password(data.password),
        role_id=user_role.id
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.get("", response_model=list[UserResponse])
def list_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["OWNER"]))
):
    return db.query(User).filter(User.is_deleted == False).all()

# 2️⃣ OWNER creates SUPER_ADMIN
@router.post("/create-super-admin", response_model=UserResponse)
def create_super_admin(
    data: UserCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["OWNER"]))
):

    existing_user = db.query(User).filter(User.email == data.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    role = db.query(Role).filter(Role.name == "SUPER_ADMIN").first()

    new_user = User(
        name=data.name,
        email=data.email,
        password_hash=hash_password(data.password),
        role_id=role.id
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# 3️⃣ SUPER_ADMIN creates ADMIN
@router.post("/create-admin", response_model=UserResponse)
def create_admin(
    data: UserCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["SUPER_ADMIN"]))
):

    existing_user = db.query(User).filter(User.email == data.email).first()

    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    role = db.query(Role).filter(Role.name == "ADMIN").first()

    new_user = User(
        name=data.name,
        email=data.email,
        password_hash=hash_password(data.password),
        role_id=role.id
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.put("/suspend/{user_id}")
def suspend_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["OWNER"]))
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.role.name == "OWNER":
        raise HTTPException(status_code=400, detail="Cannot suspend OWNER")

    user.is_suspended = True
    db.commit()

    return {"message": "User suspended successfully"}

@router.delete("/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(role_required(["OWNER"]))
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    if user.role.name != "SUPER_ADMIN":
        raise HTTPException(status_code=403, detail="Can only delete SUPER_ADMIN")

    user.is_deleted = True
    db.commit()

    return {"message": "Super Admin deleted"}