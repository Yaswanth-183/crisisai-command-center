"""Social media data ingestion (simulated)"""

import random
from datetime import datetime
from typing import Dict, Any


class SocialMediaIngestion:
    """Simulate social media crisis data"""
    
    LOCATIONS = [
        "New York, NY", "Los Angeles, CA", "Chicago, IL", "Houston, TX",
        "Miami, FL", "Seattle, WA", "Boston, MA", "Denver, CO",
        "San Francisco, CA", "Atlanta, GA", "London, UK", "Tokyo, Japan",
        "Mumbai, India", "Sydney, Australia", "Toronto, Canada"
    ]
    
    EVENT_TEMPLATES = [
        {
            "type": "protest",
            "descriptions": [
                "Large protest forming downtown",
                "Peaceful demonstration in progress",
                "Crowds gathering at city center"
            ],
            "severity_range": (3, 7)
        },
        {
            "type": "accident",
            "descriptions": [
                "Major traffic accident reported",
                "Vehicle collision on highway",
                "Emergency services responding to crash"
            ],
            "severity_range": (4, 8)
        },
        {
            "type": "fire",
            "descriptions": [
                "Building fire reported",
                "Smoke visible from residential area",
                "Fire department responding to blaze"
            ],
            "severity_range": (5, 9)
        },
        {
            "type": "civil_unrest",
            "descriptions": [
                "Tensions rising in neighborhood",
                "Reports of escalating situation",
                "Police presence increasing"
            ],
            "severity_range": (6, 9)
        },
        {
            "type": "infrastructure",
            "descriptions": [
                "Power outage affecting thousands",
                "Water main break reported",
                "Communication systems disrupted"
            ],
            "severity_range": (4, 7)
        }
    ]
    
    def generate_event(self) -> Dict[str, Any]:
        """Generate simulated social media crisis event"""
        template = random.choice(self.EVENT_TEMPLATES)
        
        # Simulate confidence (lower for social media due to unverified sources)
        confidence = random.uniform(0.4, 0.8)
        
        # Add misinformation indicators
        misinformation_keywords = random.choice([
            [], [], [],  # Most events are genuine
            ["unconfirmed", "rumor"],
            ["allegedly", "some say"],
            ["breaking: unverified"]
        ])
        
        description = random.choice(template["descriptions"])
        if misinformation_keywords:
            description = f"{random.choice(misinformation_keywords)}: {description}"
        
        severity_min, severity_max = template["severity_range"]
        
        return {
            "source": "social_media",
            "event_type": template["type"],
            "location": random.choice(self.LOCATIONS),
            "description": description,
            "severity": random.uniform(severity_min, severity_max),
            "confidence": confidence,
            "timestamp": datetime.utcnow().isoformat(),
            "metadata": {
                "platform": random.choice(["Twitter", "Facebook", "Reddit", "Instagram"]),
                "engagement": random.randint(10, 10000),
                "verified_source": random.choice([True, False, False])  # Most unverified
            }
        }
