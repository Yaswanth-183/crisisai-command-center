"""Weather alerts data ingestion (simulated)"""

import random
from datetime import datetime
from typing import Dict, Any


class WeatherIngestion:
    """Simulate weather alert crisis data"""
    
    LOCATIONS = [
        "Florida Coast", "California", "Midwest USA", "Gulf Coast",
        "East Coast USA", "Caribbean Islands", "Pacific Northwest",
        "Southern Plains", "Northeast USA", "Southeast Asia",
        "European Coast", "Australian Coast"
    ]
    
    EVENT_TEMPLATES = [
        {
            "type": "hurricane",
            "descriptions": [
                "Hurricane warning issued",
                "Major storm system approaching",
                "Evacuation orders in effect"
            ],
            "severity_range": (8, 10)
        },
        {
            "type": "tornado",
            "descriptions": [
                "Tornado watch in effect",
                "Severe thunderstorm warning",
                "Multiple tornadoes reported"
            ],
            "severity_range": (7, 10)
        },
        {
            "type": "flood",
            "descriptions": [
                "Flash flood warning issued",
                "River levels rising rapidly",
                "Heavy rainfall causing flooding"
            ],
            "severity_range": (6, 9)
        },
        {
            "type": "blizzard",
            "descriptions": [
                "Winter storm warning active",
                "Blizzard conditions expected",
                "Heavy snowfall disrupting travel"
            ],
            "severity_range": (5, 8)
        },
        {
            "type": "heat_wave",
            "descriptions": [
                "Extreme heat advisory issued",
                "Record temperatures expected",
                "Heat emergency declared"
            ],
            "severity_range": (5, 7)
        },
        {
            "type": "wildfire",
            "descriptions": [
                "Wildfire warning in effect",
                "Red flag conditions present",
                "Fire danger extremely high"
            ],
            "severity_range": (7, 10)
        }
    ]
    
    def generate_event(self) -> Dict[str, Any]:
        """Generate simulated weather crisis event"""
        template = random.choice(self.EVENT_TEMPLATES)
        
        # Weather alerts have very high confidence (scientific data)
        confidence = random.uniform(0.85, 0.98)
        
        severity_min, severity_max = template["severity_range"]
        
        return {
            "source": "weather",
            "event_type": template["type"],
            "location": random.choice(self.LOCATIONS),
            "description": random.choice(template["descriptions"]),
            "severity": random.uniform(severity_min, severity_max),
            "confidence": confidence,
            "timestamp": datetime.utcnow().isoformat(),
            "metadata": {
                "agency": "National Weather Service",
                "alert_level": random.choice(["Watch", "Warning", "Advisory"]),
                "duration_hours": random.randint(3, 48),
                "affected_population": random.randint(10000, 5000000)
            }
        }
