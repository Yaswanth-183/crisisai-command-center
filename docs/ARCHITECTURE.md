# 🏗️ CrisisAI Command Center - Architecture Documentation

## System Overview

CrisisAI is a real-time crisis intelligence platform that processes multi-source data streams, applies AI-powered analysis, and delivers actionable insights through a live dashboard.

## Component Architecture

### Data Flow Pipeline

```
[Sources] → [Ingestion] → [Analysis] → [GenAI] → [Database] → [WebSocket] → [Frontend]
```

### 1. Data Sources (Simulated)
- **Social Media**: Low confidence, potential misinformation
- **News Feeds**: High confidence, verified sources
- **Weather Alerts**: Very high confidence, scientific data

### 2. Analysis Engine
- **Misinformation Detection**: Rule-based keyword and source analysis
- **Severity Calculation**: Multi-factor scoring with confidence adjustment
- **Escalation Logic**: Threshold-based decision making

### 3. GenAI Integration
- **Claude API**: Sonnet 4 for explanations and summaries
- **Fallback**: Rule-based text generation if API unavailable
- **Smart Prompting**: Context-aware prompt engineering

### 4. Real-time Streaming
- **WebSocket**: Bidirectional communication
- **Broadcasting**: Push to all connected clients
- **Connection Management**: Automatic reconnection

### 5. Frontend Dashboard
- **Military Theme**: Command center aesthetic
- **Live Updates**: Real-time event rendering
- **Interactive**: Filters, alerts, statistics

## Technology Stack

**Backend**: FastAPI, SQLAlchemy, Anthropic Claude API
**Frontend**: Vanilla JS, WebSocket API, CSS Grid
**Database**: SQLite (async)
**Deployment**: Docker, Docker Compose

## Scalability Considerations

- **Async Architecture**: Non-blocking I/O operations
- **Connection Pooling**: Efficient WebSocket management
- **Database Indexing**: Fast event queries
- **Stateless Design**: Horizontal scaling ready

## Security Features

- **Input Validation**: Pydantic models
- **Error Handling**: Comprehensive try-catch blocks
- **CORS Configuration**: Controlled cross-origin access
- **Environment Variables**: Secure configuration management
