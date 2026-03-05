from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import HTTPException
from sqlalchemy import text

from app.db.database import engine
from app.api.auth import router as auth_router
from app.api.test_roles import router as test_router
from app.api.event import router as event_router
from app.api.user import router as user_router
from app.api.booking import router as booking_router
from app.api.payment import router as payment_router
from app.api.analytics import router as analytics_router
from app.core.init_owner import create_owner


app = FastAPI(title="EventSphere API", version="1.0.0")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(HTTPException)
async def custom_http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.detail
        }
    )


app.include_router(auth_router)
app.include_router(test_router)
app.include_router(event_router)
app.include_router(user_router)
app.include_router(booking_router)
app.include_router(payment_router)
app.include_router(analytics_router)


@app.on_event("startup")
def on_startup():
    """
    Startup tasks:
    - Create OWNER account if not exists
    - DO NOT seed roles here (handled by Alembic migration)
    """
    create_owner()


@app.get("/")
def root():
    return {"message": "EventSphere Production Backend Running"}


@app.get("/health")
def health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {"status": "Database Connected"}
    except Exception as e:
        return {"status": "Database Connection Failed", "error": str(e)}