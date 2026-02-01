"""
Real News Ingestion - COMPLETE WORKING VERSION
Fetches real news from multiple sources with fallbacks
"""

import aiohttp
import asyncio
import logging
from typing import List, Dict, Any
from datetime import datetime
import random
import os

logger = logging.getLogger(__name__)

class RealNewsIngestion:
    """Fetches real news from multiple sources"""
    
    def __init__(self):
        self.newsapi_key = os.getenv('NEWSAPI_KEY', '')
        self.sources_attempted = []
        
    async def fetch_real_news(self) -> List[Dict[str, Any]]:
        """Fetch real news from available sources"""
        
        logger.info("🔍 Starting real news fetch...")
        self.sources_attempted = []
        
        # Try multiple sources in order
        news_items = []
        
        # Source 1: NewsAPI (if key available)
        if self.newsapi_key and self.newsapi_key.strip():
            try:
                news_items = await self._fetch_from_newsapi()
                if news_items:
                    logger.info(f"✅ Fetched {len(news_items)} articles from NewsAPI")
                    return news_items
            except Exception as e:
                logger.error(f"❌ NewsAPI failed: {e}")
        
        # Source 2: RSS2JSON (no key needed)
        try:
            news_items = await self._fetch_from_rss2json()
            if news_items:
                logger.info(f"✅ Fetched {len(news_items)} articles from RSS2JSON")
                return news_items
        except Exception as e:
            logger.error(f"❌ RSS2JSON failed: {e}")
        
        # Source 3: The Guardian (backup)
        try:
            news_items = await self._fetch_from_guardian()
            if news_items:
                logger.info(f"✅ Fetched {len(news_items)} articles from Guardian")
                return news_items
        except Exception as e:
            logger.error(f"❌ Guardian failed: {e}")
        
        logger.warning("⚠️ All news sources failed, returning empty list")
        return []
    
    async def _fetch_from_newsapi(self) -> List[Dict[str, Any]]:
        """Fetch from NewsAPI.org"""
        
        url = "https://newsapi.org/v2/top-headlines"
        params = {
            'apiKey': self.newsapi_key,
            'language': 'en',
            'pageSize': 5,
            'category': 'general'
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.get(url, params=params, timeout=10) as response:
                if response.status != 200:
                    raise Exception(f"NewsAPI returned status {response.status}")
                
                data = await response.json()
                
                if data.get('status') != 'ok':
                    raise Exception(f"NewsAPI error: {data.get('message')}")
                
                articles = data.get('articles', [])
                return [self._convert_newsapi_article(article) for article in articles[:3]]
    
    async def _fetch_from_rss2json(self) -> List[Dict[str, Any]]:
        """Fetch from RSS2JSON (BBC News RSS feed)"""
        
        # BBC News RSS feed
        rss_url = "http://feeds.bbci.co.uk/news/world/rss.xml"
        url = f"https://api.rss2json.com/v1/api.json?rss_url={rss_url}"
        
        async with aiohttp.ClientSession() as session:
            async with session.get(url, timeout=10) as response:
                if response.status != 200:
                    raise Exception(f"RSS2JSON returned status {response.status}")
                
                data = await response.json()
                
                if data.get('status') != 'ok':
                    raise Exception(f"RSS2JSON error")
                
                items = data.get('items', [])
                return [self._convert_rss_item(item) for item in items[:3]]
    
    async def _fetch_from_guardian(self) -> List[Dict[str, Any]]:
        """Fetch from The Guardian API (no key needed for basic)"""
        
        url = "https://content.guardianapis.com/search"
        params = {
            'show-fields': 'headline,thumbnail',
            'page-size': 3,
            'api-key': 'test'  # Free tier key
        }
        
        async with aiohttp.ClientSession() as session:
            async with session.get(url, params=params, timeout=10) as response:
                if response.status != 200:
                    raise Exception(f"Guardian returned status {response.status}")
                
                data = await response.json()
                results = data.get('response', {}).get('results', [])
                return [self._convert_guardian_article(article) for article in results]
    
    def _convert_newsapi_article(self, article: Dict) -> Dict[str, Any]:
        """Convert NewsAPI article to crisis event format"""
        
        title = article.get('title', 'Unknown')
        description = article.get('description', title)
        
        return {
            'event_id': f"news_{datetime.now().timestamp()}_{random.randint(1000, 9999)}",
            'event_type': self._determine_event_type(title + ' ' + description),
            'location': self._extract_location(title + ' ' + description),
            'description': f"📰 {title}",
            'severity': self._calculate_severity(title + ' ' + description),
            'confidence': 0.95,
            'source': 'real_news',
            'timestamp': article.get('publishedAt', datetime.now().isoformat()),
            'metadata': {
                'real_news': True,
                'outlet': article.get('source', {}).get('name', 'NewsAPI'),
                'url': article.get('url'),
                'verified': True,
            }
        }
    
    def _convert_rss_item(self, item: Dict) -> Dict[str, Any]:
        """Convert RSS item to crisis event format"""
        
        title = item.get('title', 'Unknown')
        description = item.get('description', title)
        
        return {
            'event_id': f"news_{datetime.now().timestamp()}_{random.randint(1000, 9999)}",
            'event_type': self._determine_event_type(title + ' ' + description),
            'location': self._extract_location(title + ' ' + description),
            'description': f"📰 {title}",
            'severity': self._calculate_severity(title + ' ' + description),
            'confidence': 0.95,
            'source': 'real_news',
            'timestamp': item.get('pubDate', datetime.now().isoformat()),
            'metadata': {
                'real_news': True,
                'outlet': 'BBC News',
                'url': item.get('link'),
                'verified': True,
            }
        }
    
    def _convert_guardian_article(self, article: Dict) -> Dict[str, Any]:
        """Convert Guardian article to crisis event format"""
        
        title = article.get('webTitle', 'Unknown')
        
        return {
            'event_id': f"news_{datetime.now().timestamp()}_{random.randint(1000, 9999)}",
            'event_type': self._determine_event_type(title),
            'location': self._extract_location(title),
            'description': f"📰 {title}",
            'severity': self._calculate_severity(title),
            'confidence': 0.95,
            'source': 'real_news',
            'timestamp': article.get('webPublicationDate', datetime.now().isoformat()),
            'metadata': {
                'real_news': True,
                'outlet': 'The Guardian',
                'url': article.get('webUrl'),
                'verified': True,
            }
        }
    
    def _calculate_severity(self, text: str) -> float:
        """Calculate severity from text content"""
        
        text_lower = text.lower()
        severity = 5.0  # Base severity
        
        # High severity keywords
        if any(word in text_lower for word in ['death', 'killed', 'died', 'fatal', 'casualties']):
            severity += 2.0
        if any(word in text_lower for word in ['explosion', 'attack', 'shooting', 'bombing']):
            severity += 2.5
        if any(word in text_lower for word in ['disaster', 'catastrophe', 'emergency', 'crisis']):
            severity += 1.5
        if any(word in text_lower for word in ['war', 'conflict', 'violence', 'terror']):
            severity += 2.0
        if any(word in text_lower for word in ['earthquake', 'tsunami', 'hurricane', 'flood']):
            severity += 1.5
        
        return min(severity, 10.0)
    
    def _determine_event_type(self, text: str) -> str:
        """Determine event type from text"""
        
        text_lower = text.lower()
        
        if any(word in text_lower for word in ['earthquake', 'tsunami', 'hurricane', 'flood', 'tornado']):
            return 'natural_disaster'
        if any(word in text_lower for word in ['shooting', 'attack', 'explosion', 'bombing']):
            return 'violent_event'
        if any(word in text_lower for word in ['outbreak', 'disease', 'virus', 'pandemic', 'health']):
            return 'health_emergency'
        if any(word in text_lower for word in ['fire', 'wildfire', 'blaze']):
            return 'fire_incident'
        if any(word in text_lower for word in ['protest', 'riot', 'unrest']):
            return 'civil_unrest'
        if any(word in text_lower for word in ['accident', 'crash', 'collision']):
            return 'transportation_incident'
        if any(word in text_lower for word in ['climate', 'weather', 'storm']):
            return 'weather_event'
        
        return 'general_news'
    
    def _extract_location(self, text: str) -> str:
        """Extract location from text"""
        
        # Common locations
        locations = [
            'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
            'London', 'Paris', 'Berlin', 'Madrid', 'Rome',
            'Tokyo', 'Beijing', 'Seoul', 'Singapore', 'Bangkok',
            'Sydney', 'Melbourne', 'Mumbai', 'Delhi', 'Cairo',
            'Moscow', 'Istanbul', 'Dubai', 'Tel Aviv',
            'California', 'Texas', 'Florida', 'Washington',
            'China', 'India', 'Russia', 'Japan', 'Brazil',
            'UK', 'France', 'Germany', 'Italy', 'Spain',
            'Ukraine', 'Israel', 'Gaza', 'Iran', 'Iraq',
            'Afghanistan', 'Pakistan', 'Syria', 'Yemen'
        ]
        
        for location in locations:
            if location.lower() in text.lower():
                return location
        
        return 'Global'


# Standalone test
async def test_news_fetch():
    """Test news fetching"""
    ingestion = RealNewsIngestion()
    events = await ingestion.fetch_real_news()
    
    print(f"\n✅ Fetched {len(events)} news events:\n")
    for event in events:
        print(f"- {event['description']}")
        print(f"  Location: {event['location']}")
        print(f"  Severity: {event['severity']}/10")
        print(f"  Source: {event['metadata']['outlet']}")
        print(f"  URL: {event['metadata']['url']}")
        print()

if __name__ == "__main__":
    asyncio.run(test_news_fetch())
