"""News feed data ingestion (simulated)"""

import random
from datetime import datetime
from typing import Dict, Any


class NewsIngestion:
    """Simulate news feed crisis data"""
    
    LOCATIONS = [
        "Washington DC", "Brussels, Belgium", "Beijing, China", "Moscow, Russia",
        "Delhi, India", "São Paulo, Brazil", "Cairo, Egypt", "Paris, France",
        "Berlin, Germany", "Mexico City, Mexico", "Seoul, South Korea"
    ]
    
    EVENT_TEMPLATES = [
        {
            "type": "natural_disaster",
            "descriptions": [
                "Earthquake strikes region",
                "Flooding threatens communities",
                "Hurricane approaching coast",
                "Wildfire spreads rapidly"
            ],
            "severity_range": (7, 10)
        },
        {
            "type": "political",
            "descriptions": [
                "Government announces emergency measures",
                "Political tensions escalate",
                "Election results contested",
                "Policy change sparks reactions"
            ],
            "severity_range": (5, 8)
        },
        {
            "type": "health",
            "descriptions": [
                "Disease outbreak reported",
                "Hospital capacity concerns raised",
                "Public health advisory issued",
                "Medical emergency declared"
            ],
            "severity_range": (6, 9)
        },
        {
            "type": "security",
            "descriptions": [
                "Security incident under investigation",
                "Authorities respond to threat",
                "Emergency lockdown initiated",
                "Border security increased"
            ],
            "severity_range": (7, 10)
        },
        {
            "type": "economic",
            "descriptions": [
                "Market volatility concerns analysts",
                "Economic crisis developing",
                "Major company collapse reported",
                "Supply chain disruption widespread"
            ],
            "severity_range": (5, 8)
        }
    ]
    
    NEWS_OUTLETS = [
        "Reuters", "Associated Press", "BBC", "CNN", "Al Jazeera",
        "The Guardian", "Bloomberg", "The New York Times", "The Washington Post"
    ]
    
    def generate_event(self) -> Dict[str, Any]:
        """Generate simulated news crisis event"""
        template = random.choice(self.EVENT_TEMPLATES)
        
        # News has higher confidence (verified sources)
        confidence = random.uniform(0.75, 0.95)
        
        severity_min, severity_max = template["severity_range"]
        
        return {
            "source": "news",
            "event_type": template["type"],
            "location": random.choice(self.LOCATIONS),
            "description": random.choice(template["descriptions"]),
            "severity": random.uniform(severity_min, severity_max),
            "confidence": confidence,
            "timestamp": datetime.utcnow().isoformat(),
            "metadata": {
                "outlet": random.choice(self.NEWS_OUTLETS),
                "verified": True,
                "breaking": random.choice([True, False]),
                "developing": random.choice([True, False])
            }
        }
