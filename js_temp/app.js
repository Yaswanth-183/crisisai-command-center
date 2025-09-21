/**
 * CrisisAI Command Center - Main Application
 * Real-time crisis intelligence and misinformation prevention system
 */

class CrisisAI {
    constructor() {
        this.postsAnalyzed = 1247;
        this.misinformationStopped = 23;
        this.detectionTimes = [0.2, 0.3, 0.4, 0.1, 0.5];
        this.analysisChart = null;
        
        this.init();
    }
    
    init() {
        this.initializeChart();
        this.startAutoUpdates();
        this.addInitialData();
    }
    
    initializeChart() {
        const ctx = document.getElementById('analysisChart').getContext('2d');
        this.analysisChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00'],
                datasets: [{
                    label: 'Posts Analyzed per Hour',
                    data: [45, 67, 89, 123, 156, 134, 178],
                    borderColor: '#4ecdc4',
                    backgroundColor: 'rgba(78, 205, 196, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#4ecdc4',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }, {
                    label: 'Misinformation Detected',
                    data: [2, 5, 8, 12, 15, 11, 18],
                    borderColor: '#ff6b6b',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#ff6b6b',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: 'white',
                            usePointStyle: true,
                            padding: 20
                        }
                    }
                },
                scales: {
                    y: {
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.8)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: 'rgba(255, 255, 255, 0.8)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    updateStats() {
        this.postsAnalyzed += Math.floor(Math.random() * 10) + 1;
        document.getElementById('postsAnalyzed').textContent = this.postsAnalyzed.toLocaleString();
        
        const avgTime = (this.detectionTimes.reduce((a, b) => a + b, 0) / this.detectionTimes.length).toFixed(1);
        document.getElementById('detectionTime').textContent = avgTime + 's';
        
        document.getElementById('misinformationStopped').textContent = this.misinformationStopped;
    }
    
    addFeedItem(content, type, status) {
        const feed = document.getElementById('crisisFeed');
        const item = document.createElement('div');
        item.className = `feed-item ${type}`;
        item.setAttribute('role', 'alert');
        
        const timestamp = 'Just now';
        
        item.innerHTML = `
            <div class="feed-timestamp">${timestamp}</div>
            <div class="feed-content">${content}</div>
            <div class="feed-status">${this.getStatusIcon(type)} ${status}</div>
        `;
        
        feed.insertBefore(item, feed.firstChild);
        
        // Remove old items to prevent overflow
        if (feed.children.length > 10) {
            feed.removeChild(feed.lastChild);
        }
        
        // Scroll to top to show new item
        feed.scrollTop = 0;
    }
    
    getStatusIcon(type) {
        const icons = {
            'verified': '✅',
            'misinformation': '🚫',
            'warning': '⚠️',
            'default': '📡'
        };
        return icons[type] || icons.default;
    }
    
    startAutoUpdates() {
        // Update stats every 3 seconds
        setInterval(() => this.updateStats(), 3000);
        
        // Add sample data periodically
        setInterval(() => {
            const sampleUpdates = [
                "Weather update: Storm intensity increasing",
                "Traffic alert: Highway 95 experiencing delays", 
                "Emergency services: Response teams deployed",
                "Social media monitoring: Increased activity detected"
            ];
            
            const randomUpdate = sampleUpdates[Math.floor(Math.random() * sampleUpdates.length)];
            this.addFeedItem(randomUpdate, 'verified', 'VERIFIED - Real-time update');
        }, 8000);
    }
    
    addInitialData() {
        setTimeout(() => {
            this.addFeedItem("System online - All monitoring stations active", 'verified', 'SYSTEM STATUS - Fully operational');
        }, 1000);
    }
}

// Crisis simulation functions
function simulateCrisis() {
    const crisisTypes = [
        "🌊 Flash flood warning issued for downtown area",
        "🔥 Wildfire spreading rapidly, evacuation recommended", 
        "⚡ Power grid failure affecting 50,000 residents",
        "🌪️ Tornado warning in effect for next 2 hours"
    ];
    
    const randomCrisis = crisisTypes[Math.floor(Math.random() * crisisTypes.length)];
    crisisAI.addFeedItem(randomCrisis, 'warning', 'CRISIS DETECTED - Analyzing impact');
    
    // Add follow-up verified information
    setTimeout(() => {
        crisisAI.addFeedItem("Emergency services dispatched to affected areas", 'verified', 'VERIFIED - Official Response Coordinated');
    }, 2000);
}

function addMisinformation() {
    const fakeNews = [
        "FALSE: City water supply contaminated - DO NOT DRINK",
        "FAKE: All bridges closed indefinitely",
        "MISINFORMATION: Martial law declared in city center", 
        "FALSE ALERT: Mandatory evacuation of all residents"
    ];
    
    const randomFake = fakeNews[Math.floor(Math.random() * fakeNews.length)];
    crisisAI.addFeedItem(randomFake, 'misinformation', 'MISINFORMATION DETECTED - Auto-flagged in 0.3s');
    
    crisisAI.misinformationStopped++;
    
    // Add counter-message
    setTimeout(() => {
        crisisAI.addFeedItem("OFFICIAL CORRECTION: Previous alert was false. Please follow only verified emergency channels.", 'verified', 'VERIFIED - Counter-messaging deployed');
    }, 1500);
}

function clearFeeds() {
    document.getElementById('crisisFeed').innerHTML = '';
    crisisAI.addFeedItem("System reset - Monitoring resumed", 'verified', 'SYSTEM STATUS - All feeds cleared');
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.crisisAI = new CrisisAI();
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('CrisisAI Error:', e.error);
});