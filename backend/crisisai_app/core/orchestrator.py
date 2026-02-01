"""Crisis Orchestrator - Main processing pipeline"""

import asyncio
import logging
import uuid
from datetime import datetime
from typing import Dict, Any, List
from crisisai_app.config import settings
from crisisai_app.ingestion.social import SocialMediaIngestion
from crisisai_app.ingestion.news import NewsIngestion
from crisisai_app.ingestion.weather import WeatherIngestion
from crisisai_app.analysis.misinformation import MisinformationDetector
from crisisai_app.analysis.severity import SeverityAnalyzer
from crisisai_app.genai.explainer import CrisisExplainer
from crisisai_app.genai.summarizer import SituationSummarizer
from crisisai_app.db.database import get_session
from crisisai_app.db.models import CrisisEvent
from crisisai_app.websocket_manager import ConnectionManager
import random
from crisisai_app.ingestion.real_news import RealNewsIngestion
logger = logging.getLogger(__name__)


class CrisisOrchestrator:
    """Orchestrate the entire crisis processing pipeline"""
    
    def __init__(self, connection_manager: ConnectionManager):
        self.connection_manager = connection_manager
        self.real_news_ingestion = RealNewsIngestion()
        self.news_fetch_counter = 0
        
        logger.info("✅ Real news ingestion initialized")
        # Initialize components
        self.social_ingestion = SocialMediaIngestion()
        self.news_ingestion = NewsIngestion()
        self.weather_ingestion = WeatherIngestion()
        self.misinformation_detector = MisinformationDetector()
        self.severity_analyzer = SeverityAnalyzer()
        
        self.explainer = CrisisExplainer()
        self.summarizer = SituationSummarizer()
        
        self.running = False
        self.recent_events: List[Dict[str, Any]] = []
        self.max_recent_events = 20
    
    async def start(self):
        """Start the crisis processing pipeline"""
        self.running = True
        logger.info("Crisis Orchestrator started")
        
        while self.running:
            try:
                await self._process_cycle()
                await asyncio.sleep(settings.INGESTION_INTERVAL_SECONDS)
            except Exception as e:
                logger.error(f"Error in processing cycle: {e}", exc_info=True)
                await asyncio.sleep(5)  # Wait before retrying
    
    async def stop(self):
        """Stop the crisis processing pipeline"""
        self.running = False
        logger.info("Crisis Orchestrator stopped")
    
    async def _process_cycle(self):
        """Process one cycle of crisis events"""
        # Step 1: Ingest events from all sources
        events = await self._ingest_events()
        
        if not events:
            return
        
        logger.info(f"Processing {len(events)} events")
        
        # Step 2: Process each event through the pipeline
        for event in events:
            try:
                await self._process_event(event)
            except Exception as e:
                logger.error(f"Error processing event: {e}", exc_info=True)
        
        # Step 3: Generate situation summary
        await self._generate_and_broadcast_summary()
    
    async def _ingest_events(self) -> List[Dict[str, Any]]:
        events = []
        
        # ⭐ REAL NEWS FETCHING - THIS MUST BE FIRST! ⭐
        if self.news_fetch_counter % 3 == 0:  # Every 3rd cycle (~30 seconds)
            try:
                real_news_events = await self.real_news_ingestion.fetch_real_news()
                
                if real_news_events:
                    logger.info(f"✅ Fetched {len(real_news_events)} real news events")
                    events.extend(real_news_events)
                else:
                    logger.warning("⚠️ No real news events fetched")
                    
            except Exception as e:
                logger.error(f"❌ Error fetching real news: {e}")
        
        self.news_fetch_counter += 1
        
        # Continue with simulated events...
        num_simulated = 2 if events else random.randint(
            1, settings.MAX_EVENTS_PER_CYCLE
        )

        for _ in range(num_simulated):
            source_type = random.choice(["social", "news", "weather"])
            
            if source_type == "social":
                event = self.social_ingestion.generate_event()
            elif source_type == "news":
                event = self.news_ingestion.generate_event()
            else:
                event = self.weather_ingestion.generate_event()
            
            # Add event ID
            event["event_id"] = str(uuid.uuid4())
            events.append(event)
        
        return events
    
    async def _process_event(self, event: Dict[str, Any]):
        """Process a single crisis event through the entire pipeline"""
        event_id = event.get("event_id")
        logger.info(f"Processing event {event_id}")
        
        # Step 1: Misinformation detection
        is_misinformation, misinfo_score, misinfo_reasoning = \
            self.misinformation_detector.analyze(event)
        
        # Step 2: Severity calculation
        base_severity = event.get("severity", 0)
        confidence = event.get("confidence", 0)
        
        final_severity = self.severity_analyzer.calculate_final_severity(
            base_severity, confidence, is_misinformation, misinfo_score
        )
        
        # Step 3: Escalation decision
        escalated, escalation_reasoning = \
            self.severity_analyzer.should_escalate(final_severity, event)
        
        # Create analysis object
        analysis = {
            "is_misinformation": is_misinformation,
            "misinformation_score": misinfo_score,
            "misinformation_reasoning": misinfo_reasoning,
            "final_severity": final_severity,
            "escalated": escalated,
            "escalation_reasoning": escalation_reasoning
        }
        
        # Step 4: Generate AI explanation
        genai_explanation = await self.explainer.generate_explanation(event, analysis)
        
        # Step 5: Store in database
        await self._save_to_database(event, analysis, genai_explanation)
        
        # Step 6: Broadcast to WebSocket clients
        await self._broadcast_event(event, analysis, genai_explanation)
        
        # Step 7: Add to recent events for summary
        self.recent_events.append({
            **event,
            **analysis,
            "genai_explanation": genai_explanation
        })
        
        # Keep only recent events
        if len(self.recent_events) > self.max_recent_events:
            self.recent_events = self.recent_events[-self.max_recent_events:]
    
    async def _save_to_database(
        self,
        event: Dict[str, Any],
        analysis: Dict[str, Any],
        genai_explanation: str
    ):
        """Save event to database"""
        try:
            async with get_session() as session:
                db_event = CrisisEvent(
                    event_id=event["event_id"],
                    event_type=event["event_type"],
                    location=event["location"],
                    raw_data=event.get("description", ""),
                    base_severity=event["severity"],
                    confidence=event["confidence"],
                    final_severity=analysis["final_severity"],
                    is_misinformation=analysis["is_misinformation"],
                    misinformation_score=analysis["misinformation_score"],
                    escalated=analysis["escalated"],
                    genai_explanation=genai_explanation,
                    timestamp=datetime.fromisoformat(event["timestamp"].replace("Z", "+00:00")),
                    processed_at=datetime.utcnow()
                )
                
                session.add(db_event)
                await session.flush()
                
                logger.info(f"Event {event['event_id']} saved to database")
        except Exception as e:
            logger.error(f"Error saving to database: {e}")
    
    async def _broadcast_event(
        self,
        event: Dict[str, Any],
        analysis: Dict[str, Any],
        genai_explanation: str
    ):
        """Broadcast event to all WebSocket clients"""
        message = {
            "type": "crisis_event",
            "event": {
                "event_id": event["event_id"],
                "event_type": event["event_type"],
                "location": event["location"],
                "description": event.get("description", ""),
                "source": event["source"],
                "base_severity": round(event["severity"], 2),
                "confidence": round(event["confidence"], 2),
                "timestamp": event["timestamp"],
                "metadata": event.get("metadata", {})
            },
            "analysis": {
                "final_severity": round(analysis["final_severity"], 2),
                "is_misinformation": analysis["is_misinformation"],
                "misinformation_score": round(analysis["misinformation_score"], 2),
                "escalated": analysis["escalated"],
                "escalation_reasoning": analysis["escalation_reasoning"]
            },
            "genai": {
                "explanation": genai_explanation
            }
        }
        
        await self.connection_manager.broadcast(message)
    
    async def _generate_situation_summary(self, recent_events: List[Dict]) -> str:
        """Generate dynamic AI situation summary"""
    
        if not recent_events:
            return "All systems operational. No active crisis events detected."
        
        # Get actual stats
        total_events = len(recent_events)
        escalated_count = sum(1 for e in recent_events if e.get('analysis', {}).get('escalated', False))
        
        # Calculate average severity
        severities = [e.get('analysis', {}).get('final_severity', 0) for e in recent_events]
        avg_severity = sum(severities) / len(severities) if severities else 0
        
        # Determine threat level
        if avg_severity >= 8:
            threat_level = "CRITICAL"
            action = "Immediate intervention required"
        elif avg_severity >= 6:
            threat_level = "ELEVATED"
            action = "Enhanced monitoring active"
        elif avg_severity >= 4:
            threat_level = "MODERATE"
            action = "Standard protocols in effect"
        else:
            threat_level = "LOW"
            action = "Normal operations"
        
        # Build dynamic summary
        summary = f"{threat_level} THREAT LEVEL: {total_events} active events"
        
        if escalated_count > 0:
            summary += f", {escalated_count} escalated"
        
        summary += f". {action}."
        
        # Add specific concerns if critical
        critical_events = [e for e in recent_events if e.get('analysis', {}).get('final_severity', 0) >= 8]
        if critical_events:
            locations = set(e.get('location', 'Unknown') for e in critical_events[:3])
            summary += f" Priority areas: {', '.join(locations)}."
        
        return summary
