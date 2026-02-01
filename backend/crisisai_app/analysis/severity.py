"""Severity calculation and escalation logic"""

from typing import Dict, Any, Tuple
from crisisai_app.config import settings


class SeverityAnalyzer:
    """Calculate final severity and determine escalation"""
    
    def __init__(self):
        self.escalation_threshold = settings.SEVERITY_ESCALATION_THRESHOLD
    
    def calculate_final_severity(
        self,
        base_severity: float,
        confidence: float,
        is_misinformation: bool,
        misinformation_score: float
    ) -> float:
        """
        Calculate final severity score
        
        Formula:
        final_severity = base_severity * confidence_factor * misinformation_factor
        
        Where:
        - confidence_factor: scales severity based on confidence (0.7 to 1.0)
        - misinformation_factor: reduces severity if misinformation detected
        """
        # Confidence factor (0.7 to 1.0)
        # High confidence increases severity, low confidence decreases it
        confidence_factor = 0.7 + (0.3 * confidence)
        
        # Misinformation factor (0.3 to 1.0)
        # Misinformation significantly reduces severity
        if is_misinformation:
            misinformation_factor = max(0.3, 1.0 - misinformation_score)
        else:
            misinformation_factor = 1.0
        
        # Calculate final severity
        final_severity = base_severity * confidence_factor * misinformation_factor
        
        # Ensure within bounds
        return max(0.0, min(10.0, final_severity))
    
    def should_escalate(self, final_severity: float, event: Dict[str, Any]) -> Tuple[bool, str]:
        """
        Determine if event should be escalated to authorities
        
        Returns:
            (should_escalate, reasoning)
        """
        reasons = []
        
        # Primary criterion: severity threshold
        if final_severity >= self.escalation_threshold:
            reasons.append(f"Severity {final_severity:.1f} exceeds threshold {self.escalation_threshold}")
        
        # Additional escalation criteria
        event_type = event.get("event_type", "")
        source = event.get("source", "")
        confidence = event.get("confidence", 0)
        
        # Critical event types always escalate above certain severity
        critical_types = ["natural_disaster", "security", "hurricane", "tornado", "wildfire"]
        if event_type in critical_types and final_severity >= 6.0:
            reasons.append(f"Critical event type: {event_type}")
        
        # High confidence + high severity
        if confidence >= 0.85 and final_severity >= 6.5:
            reasons.append(f"High confidence ({confidence:.2f}) with elevated severity")
        
        # News or weather sources with moderate-high severity
        if source in ["news", "weather"] and final_severity >= 6.0:
            reasons.append(f"Reliable source ({source}) with significant severity")
        
        should_escalate = len(reasons) > 0
        reasoning = "; ".join(reasons) if reasons else "Severity below escalation threshold"
        
        return should_escalate, reasoning
