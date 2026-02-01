"""Update your existing orchestrator.py - Add these changes"""

# At the top, add this import:
from crisisai_app.ingestion.real_news import RealNewsIngestion

# In the __init__ method of CrisisOrchestrator, add:
class CrisisOrchestrator:
    def __init__(self, connection_manager: ConnectionManager):
        # ... existing code ...
        
        # Add real news ingestion
        self.real_news_ingestion = RealNewsIngestion()
        self.news_fetch_counter = 0  # Fetch news every 3rd cycle (30 seconds)
    
    # In _ingest_events method, modify to include real news:
    async def _ingest_events(self) -> List[Dict[str, Any]]:
        """Ingest events from all sources"""
        events = []
        
        # Fetch real news every 3rd cycle (to avoid rate limits)
        if self.news_fetch_counter % 3 == 0:
            try:
                real_news_events = await self.real_news_ingestion.fetch_real_news()
                events.extend(real_news_events)
                logger.info(f"Fetched {len(real_news_events)} real news events")
            except Exception as e:
                logger.error(f"Error fetching real news: {e}")
        
        self.news_fetch_counter += 1
        
        # Existing simulated events (reduce count when real news is active)
        num_simulated = 2 if events else random.randint(1, settings.MAX_EVENTS_PER_CYCLE)
        
        for _ in range(num_simulated):
            source_type = random.choice(["social", "news", "weather"])
            
            if source_type == "social":
                event = self.social_ingestion.generate_event()
            elif source_type == "news":
                event = self.news_ingestion.generate_event()
            else:
                event = self.weather_ingestion.generate_event()
            
            event["event_id"] = str(uuid.uuid4())
            events.append(event)
        
        return events
