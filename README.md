# Secure Notes API

A FastAPI backend project with JWT authentication where users can securely create, update, delete, and view their personal notes.

## Features
- User Registration
- JWT Authentication
- Secure API Routes
- Create Notes
- View Personal Notes
- Update Notes
- Delete Notes
- Swagger API Documentation

## Tech Stack
- FastAPI
- SQLAlchemy
- JWT Authentication
- SQLite
- HTML + JavaScript Frontend

## Run Project

Install dependencies

pip install -r requirements.txt

Run server

python -m uvicorn app.main:app --reload

Open Swagger

http://127.0.0.1:8000/docs