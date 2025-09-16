from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
from dotenv import load_dotenv

load_dotenv()

# SQLite veritabanı URL'i
SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./bursbank.db")

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False}  # SQLite için gerekli
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Import models to register them with Base
from app.models.database_models import Base

# Dependency - database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()