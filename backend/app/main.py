# 1. Import statements
from contextlib import asynccontextmanager
import os
import secrets

from sqlalchemy import text
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware
from dotenv import load_dotenv

from app.database import Base, engine
from app.models.user import User  # noqa: F401
from app.controllers.auth import router as auth_router

load_dotenv()

SESSION_SECRET_KEY = os.getenv("SESSION_SECRET_KEY") or secrets.token_urlsafe(32)
SESSION_HTTPS_ONLY = os.getenv("SESSION_HTTPS_ONLY", "false").lower() == "true"
FRONTEND_URL = os.getenv("FRONTEND_URL", "").rstrip("/")

# 2. Lifespan function
@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


# 3. Creating the FastAPI application
app = FastAPI(
    title="SS Pro API",
    description="Authentication Backend API",
    version="1.0.0",
    lifespan=lifespan,
)

# 4. Session and CORS middleware
app.add_middleware(
    SessionMiddleware,
    secret_key=SESSION_SECRET_KEY,
    session_cookie="sspro_session",
    max_age=60 * 60 * 24 * 7,
    same_site="none" if SESSION_HTTPS_ONLY else "lax",
    https_only=SESSION_HTTPS_ONLY,
)

allowed_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
if FRONTEND_URL:
    allowed_origins.append(FRONTEND_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 5. Registering the authentication router
app.include_router(auth_router)


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "SS Pro Backend is running!"
    }

