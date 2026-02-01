"""
Application configuration
"""
from pydantic_settings import BaseSettings
from typing import List
import os


class Settings(BaseSettings):
    """Application settings loaded from environment variables"""
    
    # Server Configuration
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    DEBUG: bool = True
    
    # Database Configuration
    DATABASE_URL: str = "sqlite+aiosqlite:///./crisisai.db"
    
    # Gemini API (your existing key)
    GENAI_API_KEY: str = ""  # Will be loaded from env
    
    # News API (NEW - for real news fetching)
    NEWSAPI_KEY: str = ""  # Optional - works without it using free RSS
    
    # Data Ingestion Settings
    INGESTION_INTERVAL_SECONDS: int = 15
    MAX_EVENTS_PER_CYCLE: int = 3
    ENABLE_REAL_NEWS: bool = True  # NEW
    
    # Analysis Settings
    MISINFORMATION_THRESHOLD: float = 0.6
    SEVERITY_ESCALATION_THRESHOLD: float = 7.0
    
    # WebSocket Settings
    WS_MAX_CONNECTIONS: int = 100
    WS_HEARTBEAT_INTERVAL: int = 30
    
    # CORS Settings (NEW - for React frontend)
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:8080"]
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"
        # Allow extra fields from .env that aren't defined here
        extra = "allow"


# Global settings instance
settings = Settings()
