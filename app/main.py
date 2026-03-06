from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.database import Base, engine
from app.routes import users, notes
import app.models

app = FastAPI(title="Secure Notes API")

# create database tables
Base.metadata.create_all(bind=engine)

# include API routes
app.include_router(users.router, prefix="/api/v1")
app.include_router(notes.router, prefix="/api/v1")

# serve frontend
app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")

# enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)