from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db

router = APIRouter()

@router.post("/nfc-login")
async def nfc_login(card_uid: str, db: Session = Depends(get_db)):
    """NFC kart ile giriş"""
    # TODO: Implement NFC card authentication
    return {"message": "NFC login endpoint", "card_uid": card_uid}

@router.post("/sms-login")
async def sms_login(phone_number: str, db: Session = Depends(get_db)):
    """SMS OTP gönderme"""
    # TODO: Implement SMS OTP sending
    return {"message": "SMS sent", "phone": phone_number}

@router.post("/verify-otp")
async def verify_otp(phone_number: str, otp_code: str, db: Session = Depends(get_db)):
    """OTP doğrulama"""
    # TODO: Implement OTP verification
    return {"message": "OTP verified", "token": "sample_jwt_token"}