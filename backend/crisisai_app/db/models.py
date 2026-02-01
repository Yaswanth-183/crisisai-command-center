"""Database models for CrisisAI"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()


class CrisisEvent(Base):
    """Crisis event model for audit logging"""
    
    __tablename__ = "crisis_events"
    
    id = Column(Integer, primary_key=True, autoincrement=True)
    event_id = Column(String(100), unique=True, nullable=False, index=True)
    event_type = Column(String(50), nullable=False, index=True)
    location = Column(String(200), nullable=False)
    
    # Raw data
    raw_data = Column(Text, nullable=True)
    
    # Severity & Confidence
    base_severity = Column(Float, nullable=False)
    confidence = Column(Float, nullable=False)
    final_severity = Column(Float, nullable=False)
    
    # Analysis results
    is_misinformation = Column(Boolean, default=False)
    misinformation_score = Column(Float, default=0.0)
    escalated = Column(Boolean, default=False)
    
    # GenAI outputs
    genai_explanation = Column(Text, nullable=True)
    genai_summary = Column(Text, nullable=True)
    
    # Metadata
    timestamp = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    processed_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    def to_dict(self):
        """Convert model to dictionary"""
        return {
            "id": self.id,
            "event_id": self.event_id,
            "event_type": self.event_type,
            "location": self.location,
            "base_severity": self.base_severity,
            "confidence": self.confidence,
            "final_severity": self.final_severity,
            "is_misinformation": self.is_misinformation,
            "misinformation_score": self.misinformation_score,
            "escalated": self.escalated,
            "genai_explanation": self.genai_explanation,
            "genai_summary": self.genai_summary,
            "timestamp": self.timestamp.isoformat() if self.timestamp else None,
            "processed_at": self.processed_at.isoformat() if self.processed_at else None,
        }
