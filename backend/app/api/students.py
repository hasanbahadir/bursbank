from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db

router = APIRouter()

@router.post("/register")
async def register_student(student_data: dict, db: Session = Depends(get_db)):
    """Yeni öğrenci kaydı"""
    # TODO: Implement student registration
    return {"message": "Student registration endpoint", "data": student_data}

@router.get("/list")
async def list_students(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Öğrenci listesi"""
    # TODO: Implement student listing
    return {"message": "Student list endpoint", "skip": skip, "limit": limit}

@router.post("/assign-card")
async def assign_nfc_card(student_id: int, card_uid: str, db: Session = Depends(get_db)):
    """Öğrenciye NFC kart ata"""
    # TODO: Implement card assignment
    return {"message": "Card assignment endpoint", "student_id": student_id, "card_uid": card_uid}