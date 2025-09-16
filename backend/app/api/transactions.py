from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.wallet_service import wallet_service
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class ScholarshipTransferRequest(BaseModel):
    student_wallet: str
    amount: float
    description: Optional[str] = "Burs ödemesi"

class WithdrawRequest(BaseModel):
    wallet_number: str
    iban: str
    amount: float
    account_holder_name: str

@router.post("/transfer-scholarship")
async def transfer_scholarship(request: ScholarshipTransferRequest, db: Session = Depends(get_db)):
    """Öğrenciye burs transferi"""
    try:
        # Belediye ana cüzdan numarası (env'den alınacak)
        municipality_wallet = "MUNICIPALITY_MAIN_WALLET"  # TODO: env'den al
        
        transaction_id = await wallet_service.transfer_scholarship(
            from_wallet=municipality_wallet,
            to_wallet=request.student_wallet,
            amount=request.amount,
            description=request.description
        )
        return {"success": True, "transaction_id": transaction_id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/withdraw-to-bank")
async def withdraw_to_bank(request: WithdrawRequest, db: Session = Depends(get_db)):
    """Bankaya para çekme"""
    try:
        transaction_id = await wallet_service.withdraw_to_bank(
            wallet_number=request.wallet_number,
            iban=request.iban,
            amount=request.amount,
            account_holder_name=request.account_holder_name
        )
        return {"success": True, "transaction_id": transaction_id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/history/{wallet_number}")
async def transaction_history(wallet_number: str, page: int = 1, page_size: int = 20, db: Session = Depends(get_db)):
    """İşlem geçmişi"""
    try:
        history = await wallet_service.get_transaction_history(
            wallet_number=wallet_number,
            page=page,
            page_size=page_size
        )
        return {"success": True, "data": history}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.get("/receipt/{transaction_id}")
async def get_receipt(transaction_id: str, db: Session = Depends(get_db)):
    """İşlem dekontu"""
    try:
        receipt = await wallet_service.get_transaction_receipt(transaction_id)
        return {"success": True, "receipt": receipt}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))