/**
 * CrisisAI v2.1 - DEBUGGED VERSION
 * Fixed: Live News not showing
 */

class CrisisCommandCenter {
    constructor() {
        this.ws = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.reconnectDelay = 3000;
        this.events = [];
        this.realNewsEvents = [];
        this.criticalAlerts = [];
        this.currentFilter = 'all';
        this.locations = new Set();
        this.currentPage = 'dashboard';
        this.escalatedCount = 0;
        
        this.init();
    }
    
    init() {
        this.setupWebSocket();
        this.setupEventListeners();
        this.setupPageNavigation();
        this.startClock();
        this.loadSettings();
        
        // Debug: Log when initialized
        console.log('🔧 DEBUG: CrisisCommandCenter initialized');
    }
    
    setupWebSocket() {
        const wsUrl = 'ws://127.0.0.1:8000/ws/crisis';
        this.updateConnectionStatus('connecting', 'CONNECTING...');
        
        try {
            this.ws = new WebSocket(wsUrl);
            this.ws.onopen = () => this.handleWebSocketOpen();
            this.ws.onmessage = (event) => this.handleWebSocketMessage(event);
            this.ws.onclose = () => this.handleWebSocketClose();
            this.ws.onerror = (error) => this.handleWebSocketError(error);
        } catch (error) {
            console.error('WebSocket connection failed:', error);
            this.handleWebSocketClose();
        }
    }
    
    handleWebSocketOpen() {
        console.log('✅ WebSocket connected');
        this.reconnectAttempts = 0;
        this.updateConnectionStatus('connected', 'CONNECTED');
        this.updateSystemStatus('OPERATIONAL');
    }
    
    handleWebSocketMessage(event) {
        try {
            const data = JSON.parse(event.data);
            
            // Debug: Log all messages
            console.log('📥 WebSocket message:', data.type);
            
            switch (data.type) {
                case 'connection':
                    console.log('Connection established:', data.client_id);
                    break;
                case 'crisis_event':
                    this.handleCrisisEvent(data);
                    break;
                case 'situation_summary':
                    this.handleSituationSummary(data);
                    break;
                case 'heartbeat':
                case 'pong':
                    break;
                default:
                    console.log('Unknown message type:', data.type);
            }
            
            this.updateLastUpdate();
        } catch (error) {
            console.error('Error parsing WebSocket message:', error);
        }
    }
    
    handleWebSocketClose() {
        console.log('❌ WebSocket disconnected');
        this.updateConnectionStatus('disconnected', 'DISCONNECTED');
        this.updateSystemStatus('OFFLINE');
        
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            setTimeout(() => this.setupWebSocket(), this.reconnectDelay);
        }
    }
    
    handleWebSocketError(error) {
        console.error('WebSocket error:', error);
    }
    
    handleCrisisEvent(data) {
        const event = {
            ...data.event,
            analysis: data.analysis,
            genai: data.genai,
            timestamp: new Date(data.event.timestamp)
        };
        
        // Debug: Log event details
        console.log('🔧 DEBUG: Processing event:', {
            source: event.source,
            hasMetadata: !!event.metadata,
            realNews: event.metadata?.real_news,
            description: event.description?.substring(0, 50)
        });
        
        // Check if this is real news
        const isRealNews = event.source === 'real_news' || 
                          (event.metadata && event.metadata.real_news === true);
        
        console.log('🔧 DEBUG: isRealNews =', isRealNews);
        
        if (isRealNews) {
            // Real news handling
            console.log('📰 Adding to realNewsEvents:', event.description?.substring(0, 50));
            
            this.realNewsEvents.unshift(event);
            if (this.realNewsEvents.length > 20) {
                this.realNewsEvents = this.realNewsEvents.slice(0, 20);
            }
            
            console.log('📰 Total real news events:', this.realNewsEvents.length);
            
            // Always render real news when event arrives
            this.renderRealNews();
            
        } else {
            // Simulated crisis events
            console.log('📊 Adding to simulated events');
            
            this.events.unshift(event);
            this.locations.add(event.location);
            
            if (this.events.length > 50) {
                this.events = this.events.slice(0, 50);
            }
            
            if (event.analysis.escalated) {
                this.escalatedCount++;
            }
            
            this.renderEvents();
            this.updateDashboard();
            this.updateThreatLevel();
            this.updateMapLocations();
            
            if (typeof analytics !== 'undefined') {
                analytics.updateCharts(event);
            }
            
            if (typeof crisisMap !== 'undefined' && crisisMap.initialized) {
                crisisMap.addEventMarker(event);
            }
            
            // Critical alert handling
            if (event.analysis.escalated && event.analysis.final_severity >= 8) {
                this.addCriticalAlert(event);
                
                if (localStorage.getItem('setting-sound-alerts') === 'true') {
                    this.playAlertSound();
                }
                
                if (localStorage.getItem('setting-desktop-notifications') === 'true') {
                    this.showDesktopNotification(event);
                }
                
                if (localStorage.getItem('setting-auto-switch-alerts') !== 'false') {
                    this.switchToAlertsPage();
                }
            }
        }
    }
    
    handleSituationSummary(data) {
        const summaryEl = document.getElementById('situation-summary');
        if (summaryEl) {
            summaryEl.textContent = data.summary;
            summaryEl.style.animation = 'none';
            setTimeout(() => {
                summaryEl.style.animation = 'fadeIn 0.5s ease-out';
            }, 10);
        }
        
        if (data.stats) {
            this.updateStats(data.stats);
        }
    }
    
    addCriticalAlert(event) {
        this.criticalAlerts.unshift({
            ...event,
            alertTime: new Date(),
            acknowledged: false
        });
        
        this.updateAlertsBadge();
        
        if (this.currentPage === 'alerts') {
            this.renderAlerts();
        }
    }
    
    switchToAlertsPage() {
        const alertsTab = document.querySelector('[data-page="alerts"]');
        if (alertsTab) {
            alertsTab.click();
        }
    }
    
    updateAlertsBadge() {
        const badge = document.getElementById('alert-badge');
        const unacknowledged = this.criticalAlerts.filter(a => !a.acknowledged).length;
        
        if (badge) {
            badge.textContent = unacknowledged;
            badge.style.display = unacknowledged > 0 ? 'flex' : 'none';
        }
        
        const alertsTab = document.getElementById('alerts-tab');
        if (alertsTab && unacknowledged > 0) {
            alertsTab.classList.add('alert-flash');
            setTimeout(() => alertsTab.classList.remove('alert-flash'), 2000);
        }
    }
    
    renderAlerts() {
        const container = document.getElementById('alerts-container');
        if (!container) return;
        
        console.log('🔧 DEBUG: Rendering alerts, count:', this.criticalAlerts.length);
        
        if (this.criticalAlerts.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">✅</div>
                    <p>No Critical Alerts</p>
                    <p class="empty-subtitle">Critical escalated events will appear here</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.criticalAlerts.map((alert, index) => `
            <div class="alert-card ${alert.acknowledged ? 'acknowledged' : 'unacknowledged'}">
                <div class="alert-header-row">
                    <div class="alert-severity critical">${alert.analysis.final_severity.toFixed(1)}</div>
                    <div class="alert-info">
                        <h3>${alert.event_type.replace(/_/g, ' ').toUpperCase()}</h3>
                        <p class="alert-location">📍 ${alert.location}</p>
                        <p class="alert-time">⏱️ ${this.getTimeAgo(alert.alertTime)}</p>
                    </div>
                    <div class="alert-actions">
                        ${!alert.acknowledged ? `
                            <button class="btn btn-primary" onclick="window.crisisCenter.acknowledgeAlert(${index})">
                                ✓ Acknowledge
                            </button>
                        ` : `
                            <span class="acknowledged-badge">✓ ACKNOWLEDGED</span>
                        `}
                        <button class="btn btn-secondary" onclick="window.crisisCenter.removeAlert(${index})">
                            × Remove
                        </button>
                    </div>
                </div>
                <div class="alert-description">${alert.description}</div>
                ${alert.genai && alert.genai.explanation ? `
                    <div class="alert-explanation">
                        <strong>🤖 AI Analysis:</strong>
                        <p>${alert.genai.explanation}</p>
                    </div>
                ` : ''}
            </div>
        `).join('');
    }
    
    acknowledgeAlert(index) {
        if (this.criticalAlerts[index]) {
            this.criticalAlerts[index].acknowledged = true;
            this.updateAlertsBadge();
            this.renderAlerts();
        }
    }
    
    removeAlert(index) {
        this.criticalAlerts.splice(index, 1);
        this.updateAlertsBadge();
        this.renderAlerts();
    }
    
    // FIXED: Render real news
    renderRealNews() {
        const newsGrid = document.getElementById('news-grid');
        if (!newsGrid) {
            console.log('⚠️ DEBUG: news-grid element not found!');
            return;
        }
        
        console.log('🔧 DEBUG: Rendering real news, count:', this.realNewsEvents.length);
        
        if (this.realNewsEvents.length === 0) {
            newsGrid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📰</div>
                    <p>No real news events yet</p>
                    <p class="empty-subtitle">Real news from verified sources will appear here</p>
                    <p class="empty-subtitle">Backend fetches news every ~30 seconds</p>
                </div>
            `;
            return;
        }
        
        // Create news cards
        const newsHTML = this.realNewsEvents.map(event => {
            console.log('🔧 DEBUG: Creating card for:', event.description?.substring(0, 30));
            return this.createNewsCard(event);
        }).join('');
        
        newsGrid.innerHTML = newsHTML;
        console.log('✅ DEBUG: News grid updated with', this.realNewsEvents.length, 'articles');
    }
    
    createNewsCard(event) {
        const timeAgo = this.getTimeAgo(event.timestamp);
        const severityClass = event.analysis.final_severity >= 8 ? 'critical' : 
                             event.analysis.final_severity >= 6 ? 'high' : 'normal';
        
        return `
            <div class="news-card ${severityClass}">
                <div class="news-badge">${event.metadata?.outlet || 'News Source'}</div>
                <div class="news-content">
                    <h3 class="news-title">${event.description.replace('📰 ', '')}</h3>
                    <div class="news-meta">
                        <span class="news-location">📍 ${event.location}</span>
                        <span class="news-severity">Severity: ${event.analysis.final_severity.toFixed(1)}/10</span>
                    </div>
                    ${event.metadata?.url ? `
                        <a href="${event.metadata.url}" target="_blank" class="news-link" rel="noopener noreferrer">
                            📄 Read Full Article →
                        </a>
                    ` : ''}
                    ${event.genai && event.genai.explanation ? `
                        <div class="news-ai-summary">
                            <strong>🤖 AI Summary:</strong>
                            <p>${event.genai.explanation}</p>
                        </div>
                    ` : ''}
                    <div class="news-footer">
                        <span class="news-time">⏱️ ${timeAgo}</span>
                        ${event.analysis.escalated ? '<span class="news-escalated">⚠️ ESCALATED</span>' : ''}
                        <span class="news-verified">✓ VERIFIED</span>
                    </div>
                </div>
            </div>
        `;
    }
    
    setupPageNavigation() {
        const navTabs = document.querySelectorAll('.nav-tab');
        const pages = document.querySelectorAll('.page');
        
        navTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const pageName = tab.dataset.page;
                
                console.log('🔧 DEBUG: Switching to page:', pageName);
                
                navTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                pages.forEach(p => p.classList.remove('active'));
                const targetPage = document.getElementById(`page-${pageName}`);
                if (targetPage) {
                    targetPage.classList.add('active');
                    this.currentPage = pageName;
                    
                    // Render content when switching pages
                    if (pageName === 'live-news') {
                        console.log('🔧 DEBUG: Live News page activated, rendering...');
                        this.renderRealNews();
                    } else if (pageName === 'alerts') {
                        this.renderAlerts();
                    }
                }
            });
        });
    }
    
    renderEvents() {
        const container = document.getElementById('events-container');
        if (!container) return;
        
        const filteredEvents = this.getFilteredEvents();
        container.innerHTML = '';
        
        if (filteredEvents.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📡</div>
                    <p>No events matching current filter</p>
                </div>
            `;
            return;
        }
        
        filteredEvents.forEach(event => {
            container.appendChild(this.createEventCard(event));
        });
    }
    
    createEventCard(event) {
        const card = document.createElement('div');
        card.className = 'crisis-event';
        
        if (event.analysis.escalated) card.classList.add('escalated');
        if (event.analysis.final_severity >= 7) card.classList.add('high-severity');
        
        let severityClass = '';
        if (event.analysis.final_severity >= 8) severityClass = 'critical';
        else if (event.analysis.final_severity >= 6) severityClass = 'high';
        
        let badges = '';
        if (event.analysis.escalated) {
            badges += '<span class="badge badge-escalated">⚠️ ESCALATED</span>';
        }
        if (event.analysis.is_misinformation) {
            badges += '<span class="badge badge-misinformation">⚠️ MISINFO</span>';
        }
        
        card.innerHTML = `
            <div class="event-header">
                <div class="event-title">
                    <div class="event-type">${event.event_type.replace(/_/g, ' ').toUpperCase()}</div>
                    <div class="event-location">📍 ${event.location}</div>
                </div>
                <div class="event-badges">
                    ${badges}
                    <div class="severity-indicator ${severityClass}">${event.analysis.final_severity.toFixed(1)}</div>
                </div>
            </div>
            <div class="event-description">${event.description}</div>
            <div class="event-metadata">
                <div class="metadata-item">
                    <span class="metadata-label">SOURCE</span>
                    <span class="metadata-value">${event.source.toUpperCase()}</span>
                </div>
                <div class="metadata-item">
                    <span class="metadata-label">CONFIDENCE</span>
                    <span class="metadata-value">${(event.confidence * 100).toFixed(0)}%</span>
                </div>
            </div>
            ${event.genai && event.genai.explanation ? `
                <div class="event-explanation">
                    <div class="explanation-label">🤖 AI Analysis</div>
                    <div class="explanation-text">${event.genai.explanation}</div>
                </div>
            ` : ''}
            <div class="event-timestamp">${this.getTimeAgo(event.timestamp)}</div>
        `;
        
        return card;
    }
    
    getFilteredEvents() {
        switch (this.currentFilter) {
            case 'escalated':
                return this.events.filter(e => e.analysis.escalated);
            case 'high-severity':
                return this.events.filter(e => e.analysis.final_severity >= 7);
            default:
                return this.events;
        }
    }
    
    updateDashboard() {
        const criticalCount = this.events.filter(e => e.analysis.final_severity >= 8).length;
        this.updateElement('dashboard-critical', criticalCount);
        
        const misinfoCount = this.events.filter(e => e.analysis.is_misinformation).length;
        this.updateElement('dashboard-misinformation', misinfoCount);
        
        this.updateElement('dashboard-locations', this.locations.size);
        this.updateElement('active-events', this.events.length);
    }
    
    updateStats(stats) {
        this.updateElement('stat-total', stats.total_events || 0);
        this.updateElement('stat-escalated', this.escalatedCount);
        this.updateElement('stat-severity', (stats.avg_severity || 0).toFixed(1));
    }
    
    updateThreatLevel() {
        const avgSeverity = this.events.length > 0
            ? this.events.reduce((sum, e) => sum + e.analysis.final_severity, 0) / this.events.length
            : 0;
        
        const threatLevelEl = document.getElementById('threat-level');
        if (!threatLevelEl) return;
        
        let level, color;
        if (avgSeverity >= 7) {
            level = 'HIGH';
            color = '#ff1744';
        } else if (avgSeverity >= 5) {
            level = 'MODERATE';
            color = '#ffd700';
        } else {
            level = 'LOW';
            color = '#00e676';
        }
        
        threatLevelEl.textContent = level;
        threatLevelEl.style.color = color;
        threatLevelEl.style.borderColor = color;
        threatLevelEl.style.background = `${color}1a`;
    }
    
    updateMapLocations() {
        const locationList = document.getElementById('location-list');
        if (!locationList) return;
        
        const locationCounts = {};
        this.events.forEach(event => {
            locationCounts[event.location] = (locationCounts[event.location] || 0) + 1;
        });
        
        locationList.innerHTML = Object.entries(locationCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([location, count]) => `
                <div class="location-item">
                    <span class="location-name">📍 ${location}</span>
                    <span class="location-count">${count}</span>
                </div>
            `).join('');
    }
    
    updateConnectionStatus(status, text) {
        const statusEl = document.getElementById('connection-status');
        if (!statusEl) return;
        statusEl.className = `connection-status ${status}`;
        statusEl.querySelector('span').textContent = text;
    }
    
    updateSystemStatus(status) {
        this.updateElement('system-status', status);
    }
    
    updateLastUpdate() {
        const timeString = new Date().toLocaleTimeString('en-US', { hour12: false });
        this.updateElement('last-update', timeString);
    }
    
    updateElement(id, value) {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    }
    
    getTimeAgo(timestamp) {
        const seconds = Math.floor((new Date() - timestamp) / 1000);
        if (seconds < 60) return `${seconds}s ago`;
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    }
    
    setupEventListeners() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderEvents();
            });
        });
    }
    
    startClock() {
        this.updateLastUpdate();
        setInterval(() => this.updateLastUpdate(), 1000);
    }
    
    loadSettings() {
        const checkboxes = ['setting-auto-switch-alerts', 'setting-sound-alerts', 'setting-desktop-notifications'];
        checkboxes.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                const saved = localStorage.getItem(id);
                if (saved !== null) el.checked = saved === 'true';
            }
        });
    }
    
    playAlertSound() {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 800;
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
    }
    
    showDesktopNotification(event) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('⚠️ Critical Crisis Alert', {
                body: `${event.event_type.replace(/_/g, ' ')} in ${event.location}`
            });
        } else if (Notification.permission !== 'denied') {
            Notification.requestPermission();
        }
    }
}

// Global functions
function refreshSummary() {
    console.log('Refreshing summary...');
}

function refreshRealNews() {
    console.log('🔧 DEBUG: Manual refresh requested');
    if (window.crisisCenter) {
        console.log('🔧 DEBUG: Real news count:', window.crisisCenter.realNewsEvents.length);
        window.crisisCenter.renderRealNews();
    }
}

function clearAllAlerts() {
    if (window.crisisCenter && confirm('Clear all alerts?')) {
        window.crisisCenter.criticalAlerts = [];
        window.crisisCenter.updateAlertsBadge();
        window.crisisCenter.renderAlerts();
    }
}

function acknowledgeAllAlerts() {
    if (window.crisisCenter) {
        window.crisisCenter.criticalAlerts.forEach(alert => alert.acknowledged = true);
        window.crisisCenter.updateAlertsBadge();
        window.crisisCenter.renderAlerts();
    }
}

function saveSettings() {
    const checkboxes = ['setting-auto-switch-alerts', 'setting-sound-alerts', 'setting-desktop-notifications'];
    checkboxes.forEach(id => {
        const el = document.getElementById(id);
        if (el) localStorage.setItem(id, el.checked);
    });
    alert('✅ Settings saved!');
}

function resetSettings() {
    if (confirm('Reset all settings?')) {
        localStorage.clear();
        location.reload();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 CrisisAI v2.1 - DEBUGGED VERSION');
    window.crisisCenter = new CrisisCommandCenter();
    
    // Debug: Check for news grid
    setTimeout(() => {
        const newsGrid = document.getElementById('news-grid');
        console.log('🔧 DEBUG: news-grid element exists?', !!newsGrid);
    }, 1000);
});