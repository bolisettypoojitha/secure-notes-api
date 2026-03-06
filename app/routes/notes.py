from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
import app.models as models
import app.schemas as schemas
from app.auth import get_current_user

router = APIRouter()


# Database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# CREATE NOTE
@router.post("/notes")
def create_note(
    note: schemas.NoteCreate,
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    new_note = models.Note(
        title=note.title,
        content=note.content,
        owner_id=user_id
    )

    db.add(new_note)
    db.commit()
    db.refresh(new_note)

    return {"message": "Note created", "note": new_note}


# READ NOTES (only user's notes)
@router.get("/notes")
def get_notes(
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    notes = db.query(models.Note).filter(
        models.Note.owner_id == user_id
    ).all()

    return notes


# UPDATE NOTE (only user's note)
@router.put("/notes/{note_id}")
def update_note(
    note_id: int,
    note: schemas.NoteCreate,
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    db_note = db.query(models.Note).filter(
        models.Note.id == note_id,
        models.Note.owner_id == user_id
    ).first()

    if not db_note:
        raise HTTPException(status_code=404, detail="Note not found")

    db_note.title = note.title
    db_note.content = note.content

    db.commit()
    db.refresh(db_note)

    return {"message": "Note updated", "note": db_note}


# DELETE NOTE (only user's note)
@router.delete("/notes/{note_id}")
def delete_note(
    note_id: int,
    user_id: int = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    note = db.query(models.Note).filter(
        models.Note.id == note_id,
        models.Note.owner_id == user_id
    ).first()

    if not note:
        raise HTTPException(status_code=404, detail="Note not found")

    db.delete(note)
    db.commit()

    return {"message": "Note deleted"}