from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.services.wallet_service import wallet_service
from app.utils.error_handling import WalletAPIException, ValidationException
from app.utils.logger import log_api_request, log_api_response
from pydantic import BaseModel, validator
from typing import Optional

router = APIRouter()

class CreateWalletRequest(BaseModel):
    name: str
    currency_code: str = "TRY"
    tenant_id: int = 0
    
    @validator('name')
    def validate_name(cls, v):
        if not v or len(v.strip()) < 2:
            raise ValueError('Name must be at least 2 characters long')
        return v.strip()

class TransferRequest(BaseModel):
    from_wallet: str
    to_wallet: str
    amount: float
    description: Optional[str] = "Burs ödemesi"
    
    @validator('amount')
    def validate_amount(cls, v):
        if v <= 0:
            raise ValueError('Amount must be greater than 0')
        if v > 10000:  # Max transfer limit
            raise ValueError('Amount cannot exceed 10,000 TRY')
        return v

@router.post("/create")
async def create_wallet(request: CreateWalletRequest, db: Session = Depends(get_db)):
    """Öğrenci için cüzdan oluştur"""
    try:
        log_api_request("/wallet/create", "POST", request.dict())
        
        wallet_number = await wallet_service.create_student_wallet(
            name=request.name,
            currency_code=request.currency_code,
            tenant_id=request.tenant_id
        )
        
        response = {"success": True, "wallet_number": wallet_number}
        log_api_response("/wallet/create", 200, response)
        
        return response
        
    except ValidationException as e:
        raise HTTPException(status_code=400, detail=e.message)
    except WalletAPIException as e:
        raise HTTPException(status_code=400, detail=e.message)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/info/{wallet_number}")
async def get_wallet_info(wallet_number: str, db: Session = Depends(get_db)):
    """Cüzdan bilgilerini getir"""
    try:
        log_api_request(f"/wallet/info/{wallet_number}", "GET")
        
        wallet_info = await wallet_service.get_wallet_info(wallet_number)
        
        response = {"success": True, "data": wallet_info}
        log_api_response(f"/wallet/info/{wallet_number}", 200)
        
        return response
        
    except WalletAPIException as e:
        raise HTTPException(status_code=400, detail=e.message)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/balance/{wallet_number}")
async def get_balance(wallet_number: str, db: Session = Depends(get_db)):
    """Cüzdan bakiyesi sorgula"""
    try:
        log_api_request(f"/wallet/balance/{wallet_number}", "GET")
        
        balance = await wallet_service.get_wallet_balance(wallet_number)
        
        response = {"success": True, "balance": balance}
        log_api_response(f"/wallet/balance/{wallet_number}", 200, {"balance": balance["total_balance"]})
        
        return response
        
    except WalletAPIException as e:
        raise HTTPException(status_code=400, detail=e.message)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/transfer")
async def transfer_money(request: TransferRequest, db: Session = Depends(get_db)):
    """Para transferi yap"""
    try:
        log_api_request("/wallet/transfer", "POST", request.dict())
        
        transaction_id = await wallet_service.transfer_scholarship(
            from_wallet=request.from_wallet,
            to_wallet=request.to_wallet,
            amount=request.amount,
            description=request.description
        )
        
        response = {"success": True, "transaction_id": transaction_id}
        log_api_response("/wallet/transfer", 200, response)
        
        return response
        
    except ValidationException as e:
        raise HTTPException(status_code=400, detail=e.message)
    except WalletAPIException as e:
        raise HTTPException(status_code=400, detail=e.message)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal server error")