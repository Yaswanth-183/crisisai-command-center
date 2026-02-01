# 🚀 CrisisAI v2.0 Enhanced - Setup Guide

## 📦 What's New in v2.0

### ✨ Major Enhancements
1. **Multi-Page Dashboard** - 5 different pages:
   - 📊 Dashboard (main view)
   - 📰 Live News (real-time news feed)
   - 📈 Analytics (charts and visualizations)
   - 🗺️ Crisis Map (location tracking)
   - ⚙️ Settings (customization options)

2. **Real-Time News Integration**
   - Free RSS2JSON API (no key needed!)
   - Multiple news categories
   - Live updates every 5 minutes
   - Fallback to Guardian API
   - Beautiful news cards with images

3. **Interactive Charts** (Chart.js)
   - Severity distribution (doughnut chart)
   - Events by type (bar chart)
   - Timeline visualization (line chart)
   - Source reliability (polar chart)

4. **Enhanced Features**
   - Sound alerts for critical events
   - Desktop notifications
   - Customizable settings
   - Crisis location map
   - Auto-refresh controls

## 🔧 Setup Instructions

### Step 1: Replace Frontend Files

1. Navigate to your project:
```cmd
cd D:\crisisai-command-center
```

2. Backup your current frontend (optional):
```cmd
mkdir frontend-backup
copy frontend\*.* frontend-backup\
```

3. Replace with enhanced files:
```cmd
copy /Y D:\Downloads\crisisai-enhanced\frontend\*.* frontend\
```

Or manually copy these files from the enhanced folder to your `frontend/` directory:
- `index.html` (replace existing)
- `style.css` (replace existing)
- `app.js` (replace existing)
- `news-api.js` (NEW file)
- `analytics.js` (NEW file)

### Step 2: Verify Files

Your `frontend/` folder should now have:
```
frontend/
├── index.html    ← Enhanced multi-page HTML
├── style.css     ← Enhanced styles with new pages
├── app.js        ← Enhanced with navigation
├── news-api.js   ← NEW - Real-time news fetching
└── analytics.js  ← NEW - Charts and analytics
```

### Step 3: Backend (No Changes Needed!)

Your existing backend with Gemini API works perfectly! No changes required.

Just make sure it's running:
```cmd
cd backend
venv\Scripts\activate
python main.py
```

### Step 4: Start Frontend

```cmd
cd frontend
python -m http.server 8080
```

### Step 5: Open Enhanced Dashboard

Navigate to: **http://localhost:8080**

## 🎯 New Features Guide

### 1. Multi-Page Navigation

Click the tabs at the top to switch between pages:
- **Dashboard** - Main crisis monitoring view
- **Live News** - Real-time world news feed
- **Analytics** - Visual charts and graphs
- **Crisis Map** - Location-based event tracking
- **Settings** - Customize your experience

### 2. Live News Page

**Features:**
- Real-time news from multiple sources (RSS feeds)
- Category selection (General, Breaking, Disaster, Politics, Health)
- Auto-refresh every 5 minutes
- Beautiful cards with images
- Direct links to full articles

**Free News Sources Used:**
- RSS2JSON API (no key needed)
- The Guardian Open API
- BBC World News RSS
- NYTimes RSS Feeds

**Optional Enhancement:**
- Get a free NewsAPI.org key at https://newsapi.org
- Add it in Settings page for more sources
- 100 requests/day free tier

### 3. Analytics Page

**Charts Included:**
- **Severity Distribution** - See event severity breakdown
- **Events by Type** - Bar chart of event categories
- **Timeline** - Event flow over time
- **Source Reliability** - Data source comparison

**Auto-Updates:** Charts update in real-time as events arrive!

### 4. Crisis Map Page

- Shows all active crisis locations
- Event count per location
- Interactive location list
- Click locations to focus

### 5. Settings Page

**Available Settings:**
- ✅ Enable/disable critical alerts
- 🔊 Sound notifications
- 📬 Desktop notifications
- 🔢 Events per page
- ⏱️ Auto-refresh interval
- 🔑 Optional NewsAPI key

**How to Use:**
1. Go to Settings page
2. Adjust preferences
3. Click "Save Settings"
4. Changes apply immediately!

## 🆓 Free Resources Used

### 1. Chart.js (FREE)
- **What**: JavaScript charting library
- **CDN**: Already included in HTML
- **License**: Open source (MIT)
- **No setup needed!**

### 2. RSS2JSON API (FREE)
- **What**: Convert RSS feeds to JSON
- **Limit**: Unlimited for open feeds
- **No key needed**: Works out of the box
- **URL**: https://rss2json.com

### 3. The Guardian Open API (FREE)
- **What**: News articles from The Guardian
- **Limit**: Limited but works without key
- **Fallback**: Automatic if RSS fails

### 4. Google Fonts (FREE)
- **Fonts**: Rajdhani + Orbitron
- **CDN**: Loaded from Google
- **No limits**

## 🎨 Customization

### Change News Categories

Edit `news-api.js` line 17-23:
```javascript
this.newsFeeds = {
    'general': 'YOUR_RSS_URL_HERE',
    'custom-category': 'ANOTHER_RSS_URL',
    // Add more categories
};
```

### Adjust Chart Colors

Edit `analytics.js` backgroundColor arrays:
```javascript
backgroundColor: [
    'rgba(YOUR, COLORS, HERE, 0.8)',
    // ...
]
```

### Modify Refresh Intervals

In Settings page or edit `news-api.js`:
```javascript
startAutoRefresh(300000); // 5 minutes in milliseconds
```

## 🐛 Troubleshooting

### News Not Loading

**Issue**: News grid shows loading spinner forever

**Solutions:**
1. Check browser console (F12) for errors
2. Try different category
3. Click "Refresh" button
4. Check internet connection

**Note**: RSS feeds may have rate limits. System automatically falls back to demo news if APIs fail.

### Charts Not Showing

**Issue**: Analytics page is blank

**Solution:**
1. Click Analytics tab
2. Wait 2-3 seconds for initialization
3. Check browser console for Chart.js errors
4. Refresh the page

### Desktop Notifications Not Working

**Issue**: No popup notifications

**Solution:**
1. Go to Settings
2. Enable "Desktop notifications"
3. Browser will ask for permission - click "Allow"
4. Test by waiting for a critical event (severity ≥ 8)

## 📊 Performance Tips

1. **Limit Events**: Set "Events per page" to 25-50 in Settings
2. **Adjust Refresh**: Increase interval to reduce API calls
3. **Clear Data**: Refresh page to reset charts
4. **Cache**: News is cached for 5 minutes automatically

## 🔒 Privacy & Security

- **No data sent externally** (except news RSS feeds)
- **Settings stored locally** (browser localStorage)
- **No cookies** or tracking
- **All processing client-side**

## 🎓 Code Structure

### Frontend Architecture

```
index.html
├── Loads 3 JavaScript files:
│   ├── app.js (main app + WebSocket)
│   ├── news-api.js (news fetching)
│   └── analytics.js (charts)
└── Includes Chart.js CDN

app.js
├── CrisisCommandCenter class
├── WebSocket management
├── Event handling
├── Multi-page navigation
└── Settings management

news-api.js
├── NewsAPIManager class
├── RSS feed fetching
├── Multiple fallback sources
├── Caching system
└── Auto-refresh

analytics.js
├── AnalyticsManager class
├── Chart.js integration
├── Real-time data updates
└── 4 different chart types
```

## 🚀 Next Steps

1. **Test All Pages**: Click through each tab
2. **Customize Settings**: Adjust to your preferences
3. **Add NewsAPI Key** (optional): For more news sources
4. **Deploy to Cloud**: Follow original deployment guide
5. **Share Your Project**: Add to GitHub/portfolio

## 💡 Tips for Interviews

**Talk About:**
- Multi-page SPA without framework (vanilla JS)
- Real-time data visualization with Chart.js
- Multiple API integrations with fallbacks
- Responsive design across pages
- Client-side caching strategies

**Demo Flow:**
1. Show Dashboard - real-time events
2. Switch to Live News - explain free APIs
3. Open Analytics - show live chart updates
4. Go to Map - location tracking
5. Settings - customization options

## 📞 Support

If you encounter issues:
1. Check browser console (F12)
2. Verify all 5 files are in frontend folder
3. Ensure backend is running
4. Try different browser
5. Clear browser cache (Ctrl+Shift+Delete)

---

**You now have a production-ready, multi-page crisis intelligence platform with real-time news and analytics!** 🎉

Everything is free, no API keys required (unless you want NewsAPI), and fully functional out of the box!
