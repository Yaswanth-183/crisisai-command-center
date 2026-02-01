# 🚀 Quick Start Guide - CrisisAI Command Center

## Prerequisites
- Python 3.8+ installed
- Modern web browser

## Installation (3 minutes)

### Option 1: Automatic (Recommended)

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

**Windows:**
```bash
start.bat
```

Then open a second terminal and start the frontend:
```bash
cd frontend
python -m http.server 8080
```

### Option 2: Manual Setup

1. **Install Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python main.py
```

2. **Start Frontend** (new terminal):
```bash
cd frontend
python -m http.server 8080
```

3. **Access Dashboard:**
Open browser to: http://localhost:8080

## What You'll See

1. **WebSocket connects** - Green "CONNECTED" indicator appears
2. **Events start flowing** - Crisis events appear in real-time every 10 seconds
3. **AI Analysis** - Each event shows AI-generated explanations
4. **Dashboard updates** - Statistics and threat levels update automatically

## Features to Try

### 1. Event Filtering
- Click "ALL" to see all events
- Click "ESCALATED" to see only critical escalated events
- Click "HIGH SEVERITY" to filter by severity ≥ 7

### 2. Watch the Data
- **Situation Summary** - AI-generated executive summary
- **Live Feed** - Real-time crisis events with badges and severity
- **Dashboard Metrics** - Critical events, misinformation flags, locations

### 3. Critical Alerts
- When a critical event (severity ≥ 8) is escalated
- Modal popup appears automatically
- Click "ACKNOWLEDGE" to dismiss

## API Endpoints to Test

```bash
# Health check
curl http://127.0.0.1:8000/

# System statistics
curl http://127.0.0.1:8000/api/stats

# Recent events
curl http://127.0.0.1:8000/api/events/recent?limit=5
```

## Configuration (Optional)

Edit `backend/.env` to customize:

```env
# How often to generate events (seconds)
INGESTION_INTERVAL_SECONDS=10

# Max events per cycle
MAX_EVENTS_PER_CYCLE=3

# Severity threshold for escalation
SEVERITY_ESCALATION_THRESHOLD=7.0

# Add Anthropic API key for better AI responses (optional)
ANTHROPIC_API_KEY=your_key_here
```

## Troubleshooting

### Backend won't start
```bash
# Check Python version
python --version  # Should be 3.8+

# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

### Frontend won't connect
- Check backend is running at http://127.0.0.1:8000
- Check WebSocket URL in browser console
- Try different port: `python -m http.server 3000`

### No events appearing
- Check backend console for errors
- Verify WebSocket connection (green indicator)
- Check browser console for JavaScript errors

## Next Steps

1. **Explore the Code** - Check README.md for architecture details
2. **Customize** - Modify event types, severity thresholds, UI
3. **Deploy** - Use Docker or cloud platforms (Render, Railway, Netlify)
4. **Extend** - Add real APIs, more data sources, charts

## Docker Deployment (Alternative)

```bash
# Build and run with Docker Compose
docker-compose up -d

# Access at:
# Backend: http://localhost:8000
# Frontend: http://localhost:8080
```

## Need Help?

- Check README.md for full documentation
- Review backend logs in terminal
- Open browser DevTools console for frontend debugging
- Check GitHub Issues for common problems

---

**Ready in 3 minutes!** 🎉

Start the backend → Start the frontend → Open browser → Crisis monitoring begins!
