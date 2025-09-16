from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, wallet, students, transactions
from app.database import engine
from app.models.database_models import Base
import os
from dotenv import load_dotenv

load_dotenv()

# Database tabloları oluştur
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="BursBank API",
    description="Yıldırım Belediyesi Burs Kartı Sistemi API",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Production'da specific domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API routes
app.include_router(auth.router, prefix="/api/v1/auth", tags=["authentication"])
app.include_router(wallet.router, prefix="/api/v1/wallet", tags=["wallet"])
app.include_router(students.router, prefix="/api/v1/students", tags=["students"])
app.include_router(transactions.router, prefix="/api/v1/transactions", tags=["transactions"])

@app.get("/")
async def root():
    return {"message": "BursBank API - Yıldırım Belediyesi Burs Kartı Sistemi"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)