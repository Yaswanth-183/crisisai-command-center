"""
CrisisAI Command Center - Main Application
A real-time GenAI-powered Crisis Intelligence & Command Center
"""

import asyncio
import logging
from contextlib import asynccontextmanager
from typing import Dict, Any
from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import coloredlogs

from crisisai_app.config import settings
from crisisai_app.db.database import init_db, get_session
from crisisai_app.websocket_manager import ConnectionManager
from crisisai_app.core.orchestrator import CrisisOrchestrator

# Configure logging
coloredlogs.install(
    level=logging.DEBUG if settings.DEBUG else logging.INFO,
    fmt='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Global state
connection_manager = ConnectionManager()
crisis_orchestrator = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifecycle"""
    logger.info("🚀 Starting CrisisAI Command Center...")
    
    # Initialize database
    await init_db()
    logger.info("✅ Database initialized")
    
    # Start crisis orchestrator
    global crisis_orchestrator
    crisis_orchestrator = CrisisOrchestrator(connection_manager)
    asyncio.create_task(crisis_orchestrator.start())
    logger.info("✅ Crisis Orchestrator started")
    
    yield
    
    # Cleanup
    logger.info("🛑 Shutting down CrisisAI Command Center...")
    if crisis_orchestrator:
        await crisis_orchestrator.stop()
    await connection_manager.disconnect_all()
    logger.info("✅ Cleanup complete")


# Create FastAPI app
app = FastAPI(
    title="CrisisAI Command Center",
    description="Real-time GenAI-powered Crisis Intelligence & Command Center",
    version="1.0.0",
    lifespan=lifespan
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Configure CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # In production, specify exact origins
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


@app.get("/")
async def health_check() -> Dict[str, Any]:
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "CrisisAI Command Center",
        "version": "1.0.0",
        "websocket_connections": connection_manager.active_connections,
        "database": "connected"
    }


@app.get("/api/stats")
async def get_stats() -> Dict[str, Any]:
    """Get system statistics"""
    try:
        async with get_session() as session:
            from crisisai_app.db.models import CrisisEvent
            from sqlalchemy import func, select
            
            # Get total events
            total_result = await session.execute(select(func.count(CrisisEvent.id)))
            total_events = total_result.scalar() or 0
            
            # Get escalated events
            escalated_result = await session.execute(
                select(func.count(CrisisEvent.id)).where(CrisisEvent.escalated == True)
            )
            escalated_events = escalated_result.scalar() or 0
            
            # Get high severity events
            high_severity_result = await session.execute(
                select(func.count(CrisisEvent.id)).where(CrisisEvent.final_severity >= 7.0)
            )
            high_severity_events = high_severity_result.scalar() or 0
            
            return {
                "total_events": total_events,
                "escalated_events": escalated_events,
                "high_severity_events": high_severity_events,
                "active_connections": connection_manager.active_connections,
                "status": "operational"
            }
    except Exception as e:
        logger.error(f"Error getting stats: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/events/recent")
async def get_recent_events(limit: int = 10) -> Dict[str, Any]:
    """Get recent crisis events"""
    try:
        async with get_session() as session:
            from crisisai_app.db.models import CrisisEvent
            from sqlalchemy import select
            
            result = await session.execute(
                select(CrisisEvent)
                .order_by(CrisisEvent.timestamp.desc())
                .limit(limit)
            )
            events = result.scalars().all()
            
            return {
                "events": [
                    {
                        "id": event.id,
                        "event_id": event.event_id,
                        "event_type": event.event_type,
                        "location": event.location,
                        "severity": event.base_severity,
                        "final_severity": event.final_severity,
                        "escalated": event.escalated,
                        "timestamp": event.timestamp.isoformat(),
                        "genai_explanation": event.genai_explanation,
                    }
                    for event in events
                ],
                "count": len(events)
            }
    except Exception as e:
        logger.error(f"Error getting recent events: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@app.websocket("/ws/crisis")
async def websocket_endpoint(websocket: WebSocket):
    """WebSocket endpoint for real-time crisis updates"""
    client_id = None
    try:
        client_id = await connection_manager.connect(websocket)
        logger.info(f"Client {client_id} connected")
        
        # Send welcome message
        await websocket.send_json({
            "type": "connection",
            "status": "connected",
            "client_id": client_id,
            "message": "Connected to CrisisAI Command Center"
        })
        
        # Keep connection alive and handle incoming messages
        while True:
            try:
                # Receive message (for heartbeat/ping)
                data = await asyncio.wait_for(
                    websocket.receive_text(),
                    timeout=settings.WS_HEARTBEAT_INTERVAL
                )
                
                # Echo back (optional: handle client commands)
                if data == "ping":
                    await websocket.send_json({"type": "pong"})
                    
            except asyncio.TimeoutError:
                # Send heartbeat
                await websocket.send_json({"type": "heartbeat"})
                
    except WebSocketDisconnect:
        logger.info(f"Client {client_id} disconnected")
    except Exception as e:
        logger.error(f"WebSocket error for client {client_id}: {e}")
    finally:
        if client_id:
            await connection_manager.disconnect(client_id)


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """Global exception handler"""
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"}
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="debug" if settings.DEBUG else "info"
    )
