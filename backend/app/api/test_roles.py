from fastapi import APIRouter, Depends
from app.dependencies.auth import role_required
from app.models.user import User

router = APIRouter(prefix="/test", tags=["RBAC Test"])


@router.get("/owner")
def owner_route(current_user: User = Depends(role_required(["OWNER"]))):
    return {"message": "Welcome OWNER", "user": current_user.email}


@router.get("/admin")
def admin_route(current_user: User = Depends(role_required(["ADMIN", "SUPER_ADMIN", "OWNER"]))):
    return {"message": "Welcome Admin Level", "user": current_user.email}


@router.get("/user")
def user_route(current_user: User = Depends(role_required(["USER", "ADMIN", "SUPER_ADMIN", "OWNER"]))):
    return {"message": "Welcome User Level", "user": current_user.email}