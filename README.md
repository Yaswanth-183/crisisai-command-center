# 🚨 CrisisAI Command Center v2.0 - Enhanced Edition

> Multi-page real-time crisis intelligence platform with live news, analytics, and Gemini AI integration

[![Version](https://img.shields.io/badge/version-2.0.0-brightgreen.svg)](https://github.com/yourusername/crisisai)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-production-success.svg)](https://github.com/yourusername/crisisai)

## 🌟 What's New in v2.0

### Major Enhancements

🎯 **Multi-Page Dashboard**
- 5 interactive pages with smooth navigation
- No framework - pure vanilla JavaScript
- Responsive design across all pages

📰 **Real-Time News Integration**
- Live world news from RSS feeds (FREE!)
- Multiple categories (General, Breaking, Disaster, Politics, Health)
- Auto-refresh with smart caching
- Fallback to multiple free sources

📊 **Interactive Analytics**
- 4 dynamic Chart.js visualizations
- Real-time chart updates
- Severity distribution, event types, timeline, source reliability
- Professional data visualization

🗺️ **Crisis Location Map**
- Track events by geographic location
- Event count per location
- Interactive location sidebar
- Visual crisis hotspot identification

⚙️ **Advanced Settings**
- Customizable alerts and notifications
- Sound alerts for critical events
- Desktop notifications support
- Adjustable refresh rates
- Optional NewsAPI integration

## 📋 Features Overview

### Core Features (Preserved from v1.0)
- ✅ Real-time WebSocket event streaming
- ✅ Google Gemini AI integration
- ✅ Multi-source data ingestion (social, news, weather)
- ✅ Misinformation detection
- ✅ Severity calculation & escalation
- ✅ SQLite database with audit logs
- ✅ Professional military command center UI

### New Features (v2.0)
- ✨ 5-page dashboard navigation
- ✨ Live RSS news feeds (no API key needed)
- ✨ Chart.js data visualizations
- ✨ Crisis location tracking
- ✨ Sound & desktop notifications
- ✨ Customizable settings panel
- ✨ Auto-refresh with caching
- ✨ Mobile-responsive design

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Modern web browser
- Your existing Gemini API key

### Installation (2 Minutes)

1. **Update Frontend Files**
```bash
cd your-crisisai-project/frontend
# Copy these 5 files from enhanced folder:
# - index.html (replace)
# - style.css (replace)
# - app.js (replace)
# - news-api.js (NEW)
# - analytics.js (NEW)
```

2. **Start Backend** (unchanged)
```bash
cd backend
venv\Scripts\activate
python main.py
```

3. **Start Frontend**
```bash
cd frontend
python -m http.server 8080
```

4. **Open Dashboard**
```
http://localhost:8080
```

## 📚 Page Guide

### 📊 Dashboard
**Main crisis monitoring interface**
- Real-time event feed
- Situation summary (Gemini AI)
- Event filters (All, Escalated, High Severity)
- Quick statistics cards

### 📰 Live News
**Real-time world news feed**
- Multiple news sources (RSS feeds)
- Category selection
- Auto-refresh every 5 minutes
- Beautiful news cards with images
- Direct links to full articles

**Free Sources:**
- RSS2JSON (unlimited)
- The Guardian Open API
- BBC News RSS
- NYTimes RSS feeds

### 📈 Analytics
**Interactive data visualization**
- Severity Distribution (Doughnut Chart)
- Events by Type (Bar Chart)
- Event Timeline (Line Chart)
- Source Reliability (Polar Chart)

All charts update in real-time as events arrive!

### 🗺️ Crisis Map
**Geographic event tracking**
- Visual map placeholder (expandable)
- Active locations sidebar
- Event count per location
- Click to focus on specific areas

### ⚙️ Settings
**Customization options**
- Critical event alerts (on/off)
- Sound notifications
- Desktop notifications
- Events per page (10/25/50/100)
- Auto-refresh interval
- Optional NewsAPI key input

## 🆓 Free Resources Used

| Resource | Purpose | Cost | Limits |
|----------|---------|------|--------|
| **RSS2JSON** | News feeds | FREE | Unlimited for open feeds |
| **Chart.js** | Data visualization | FREE | Open source (MIT) |
| **Google Fonts** | Typography | FREE | Unlimited |
| **Guardian API** | News backup | FREE | Limited without key |
| **Gemini API** | AI explanations | FREE | Your existing key |

**No paid services required!** Everything works out of the box.

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Advanced animations & grid
- **JavaScript (ES6+)** - Modern async/await
- **Chart.js** - Data visualization
- **WebSocket API** - Real-time communication

### Backend (Unchanged)
- **FastAPI** - Async Python web framework
- **SQLAlchemy** - ORM for SQLite
- **Google Gemini** - AI explanations
- **WebSocket** - Real-time streaming

## 📁 Project Structure

```
crisisai-enhanced/
├── frontend/
│   ├── index.html         ← Multi-page HTML
│   ├── style.css          ← Enhanced styles
│   ├── app.js             ← Main application
│   ├── news-api.js        ← News fetching
│   └── analytics.js       ← Charts & analytics
├── backend/
│   └── (unchanged from v1.0)
└── ENHANCED_SETUP_GUIDE.md
```

## 🎯 How It Works

### Architecture Flow

```
[Backend (Gemini AI)] ←→ [WebSocket] ←→ [Frontend]
                                           ├── Dashboard
                                           ├── Live News (RSS APIs)
                                           ├── Analytics (Chart.js)
                                           ├── Map (Locations)
                                           └── Settings (localStorage)
```

### Data Flow

1. **Backend generates/receives crisis events**
2. **WebSocket pushes to all connected clients**
3. **Frontend receives and processes**
   - Updates dashboard
   - Renders in event feed
   - Updates charts in real-time
   - Tracks locations
   - Triggers alerts if critical
4. **News module fetches independently**
   - RSS feeds every 5 minutes
   - Caches results locally
   - Multiple fallback sources

## 🎨 Customization

### Add News Categories

Edit `news-api.js`:
```javascript
this.newsFeeds = {
    'your-category': 'https://your-rss-feed-url.xml',
    // Add more...
};
```

### Change Chart Colors

Edit `analytics.js`:
```javascript
backgroundColor: [
    'rgba(255, 99, 132, 0.8)',  // Custom colors
    'rgba(54, 162, 235, 0.8)',
    // ...
]
```

### Modify Alert Sound

Edit `app.js` in `playAlertSound()`:
```javascript
oscillator.frequency.value = 1000;  // Change frequency
```

## 📊 Analytics Details

### Charts Included

1. **Severity Distribution** (Doughnut)
   - Low (0-3)
   - Medium (4-6)
   - High (7-8)
   - Critical (9-10)

2. **Events by Type** (Bar)
   - Dynamic event categories
   - Auto-updates with new types

3. **Timeline** (Line)
   - Last 20 events
   - Shows severity over time
   - Smooth animations

4. **Source Reliability** (Polar)
   - Social Media
   - News Feeds
   - Weather Alerts

## 🔧 Configuration

### Settings Saved in Browser

All settings stored in `localStorage`:
- Alert preferences
- Refresh intervals
- Display options
- API keys (encrypted in browser)

**Clear Settings:**
```javascript
localStorage.clear();
location.reload();
```

## 🐛 Troubleshooting

### News Not Loading
- Check browser console (F12)
- Try different category
- Verify internet connection
- System auto-falls back to demo news

### Charts Not Appearing
- Click Analytics tab
- Wait 2-3 seconds
- Check Chart.js loaded (view page source)
- Refresh browser

### Desktop Notifications Not Working
- Go to Settings
- Enable notifications
- Allow browser permission prompt
- Test with critical event (severity ≥ 8)

## 🚀 Deployment

### Local Development
```bash
# Backend
cd backend && python main.py

# Frontend
cd frontend && python -m http.server 8080
```

### Production Deployment

**Backend** (Render / Railway)
- Same as v1.0
- No changes needed

**Frontend** (Netlify / Vercel)
1. Upload `frontend/` folder
2. Update WebSocket URL in `app.js`:
```javascript
const wsUrl = 'wss://your-backend-url.com/ws/crisis';
```
3. Deploy!

## 📈 Performance

- **News caching**: 5-minute cache prevents excessive API calls
- **Chart optimization**: Updates without full re-render
- **Event limiting**: Keeps last 50 events in memory
- **Lazy loading**: Charts initialize only when page viewed

## 🔒 Privacy & Security

- ✅ No external data transmission (except news RSS)
- ✅ Settings stored locally only
- ✅ No cookies or tracking
- ✅ Client-side processing
- ✅ Open source code

## 💡 Use Cases

- **Emergency Operations Centers**: Monitor multiple crisis sources
- **News Rooms**: Track breaking news + crisis events
- **Research**: Analyze crisis patterns and trends
- **Education**: Teach crisis management concepts
- **Portfolio**: Demonstrate full-stack + AI skills

## 🎓 Learning Outcomes

Building this teaches:
- Multi-page SPA architecture (no framework)
- Real-time WebSocket communication
- API integration with fallbacks
- Data visualization with Chart.js
- Client-side state management
- Responsive design patterns
- Error handling strategies

## 🤝 Contributing

Contributions welcome! Areas for enhancement:
- [ ] Real map integration (Leaflet.js)
- [ ] More chart types
- [ ] Export data functionality
- [ ] User authentication
- [ ] Mobile app (React Native)
- [ ] Email/SMS alerts
- [ ] Historical data analysis

## 📝 Changelog

### v2.0.0 (2025-01-20)
- ✨ Added multi-page dashboard
- ✨ Integrated live news feeds
- ✨ Added Chart.js analytics
- ✨ Created crisis location map
- ✨ Built settings panel
- ✨ Added sound & desktop notifications
- ✨ Improved mobile responsiveness

### v1.0.0 (2025-01-19)
- 🎉 Initial release
- ✅ WebSocket real-time streaming
- ✅ Gemini AI integration
- ✅ SQLite database
- ✅ Professional UI

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Portfolio: [yourportfolio.com](https://yourportfolio.com)

## 🙏 Acknowledgments

- **Chart.js** - Beautiful charts library
- **RSS2JSON** - Free RSS to JSON conversion
- **The Guardian** - Open news API
- **Google Fonts** - Rajdhani & Orbitron fonts
- **FastAPI** - Excellent async framework
- **Google Gemini** - AI explanations

---

**Built with ❤️ for crisis intelligence and real-time monitoring**

⭐ Star this repo if you found it helpful!

📧 Questions? Open an issue or reach out!

🚀 Ready to deploy? See [ENHANCED_SETUP_GUIDE.md](ENHANCED_SETUP_GUIDE.md)
