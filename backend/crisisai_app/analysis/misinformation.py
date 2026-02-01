"""Misinformation detection using rules and heuristics"""

import re
from typing import Dict, Any, Tuple
from crisisai_app.config import settings


class MisinformationDetector:
    """Detect potential misinformation in crisis events"""
    
    # Keywords that indicate unverified information
    UNVERIFIED_KEYWORDS = [
        "unconfirmed", "rumor", "allegedly", "some say", "reports suggest",
        "breaking: unverified", "claims", "speculation", "unverified reports"
    ]
    
    # Keywords that indicate reliable sources
    VERIFIED_KEYWORDS = [
        "confirmed", "verified", "official", "authorities confirm",
        "government statement", "official report"
    ]
    
    def __init__(self):
        self.threshold = settings.MISINFORMATION_THRESHOLD
    
    def analyze(self, event: Dict[str, Any]) -> Tuple[bool, float, str]:
        """
        Analyze event for misinformation
        
        Returns:
            (is_misinformation, score, reasoning)
        """
        score = 0.0
        reasons = []
        
        description = event.get("description", "").lower()
        confidence = event.get("confidence", 1.0)
        source = event.get("source", "unknown")
        metadata = event.get("metadata", {})
        
        # Rule 1: Low confidence from social media
        if source == "social_media" and confidence < 0.6:
            score += 0.3
            reasons.append("Low confidence social media post")
        
        # Rule 2: Unverified keywords present
        unverified_count = sum(
            1 for keyword in self.UNVERIFIED_KEYWORDS
            if keyword in description
        )
        if unverified_count > 0:
            score += 0.2 * unverified_count
            reasons.append(f"Contains {unverified_count} unverified keyword(s)")
        
        # Rule 3: Verified keywords reduce score
        verified_count = sum(
            1 for keyword in self.VERIFIED_KEYWORDS
            if keyword in description
        )
        if verified_count > 0:
            score -= 0.15 * verified_count
            reasons.append(f"Contains {verified_count} verified keyword(s)")
        
        # Rule 4: Unverified source in metadata
        if not metadata.get("verified_source", True):
            score += 0.25
            reasons.append("Source not verified")
        
        # Rule 5: News and weather are generally reliable
        if source in ["news", "weather"]:
            score -= 0.2
            reasons.append(f"Reliable source type: {source}")
        
        # Rule 6: Very high severity with low confidence is suspicious
        severity = event.get("severity", 0)
        if severity > 8 and confidence < 0.5:
            score += 0.3
            reasons.append("High severity with low confidence (suspicious)")
        
        # Normalize score
        score = max(0.0, min(1.0, score))
        
        is_misinformation = score >= self.threshold
        reasoning = "; ".join(reasons) if reasons else "No indicators"
        
        return is_misinformation, score, reasoning
