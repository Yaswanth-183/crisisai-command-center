/**
 * Analytics & Charts Module
 * Uses Chart.js for data visualization
 */

class AnalyticsManager {
    constructor() {
        this.charts = {};
        this.eventData = {
            severity: {},
            types: {},
            timeline: [],
            sources: { social_media: 0, news: 0, weather: 0 }
        };
    }
    
    /**
     * Initialize all charts
     */
    initializeCharts() {
        this.createSeverityChart();
        this.createTypeChart();
        this.createTimelineChart();
        this.createSourceChart();
    }
    
    /**
     * Create severity distribution chart
     */
    createSeverityChart() {
        const ctx = document.getElementById('severity-chart');
        if (!ctx) return;
        
        // Destroy existing chart if any
        if (this.charts.severity) {
            this.charts.severity.destroy();
        }
        
        this.charts.severity = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Low (0-3)', 'Medium (4-6)', 'High (7-8)', 'Critical (9-10)'],
                datasets: [{
                    data: [0, 0, 0, 0],
                    backgroundColor: [
                        'rgba(0, 230, 118, 0.8)',
                        'rgba(255, 215, 0, 0.8)',
                        'rgba(255, 152, 0, 0.8)',
                        'rgba(255, 59, 59, 0.8)'
                    ],
                    borderColor: [
                        'rgba(0, 230, 118, 1)',
                        'rgba(255, 215, 0, 1)',
                        'rgba(255, 152, 0, 1)',
                        'rgba(255, 59, 59, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#e2e8f0',
                            font: { size: 12, family: 'Rajdhani' }
                        }
                    },
                    title: {
                        display: false
                    }
                }
            }
        });
    }
    
    /**
     * Create event type chart
     */
    createTypeChart() {
        const ctx = document.getElementById('type-chart');
        if (!ctx) return;
        
        if (this.charts.type) {
            this.charts.type.destroy();
        }
        
        this.charts.type = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: [],
                datasets: [{
                    label: 'Events by Type',
                    data: [],
                    backgroundColor: 'rgba(0, 255, 159, 0.6)',
                    borderColor: 'rgba(0, 255, 159, 1)',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Rajdhani' }
                        },
                        grid: {
                            color: 'rgba(0, 255, 159, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Rajdhani' }
                        },
                        grid: {
                            color: 'rgba(0, 255, 159, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    /**
     * Create timeline chart
     */
    createTimelineChart() {
        const ctx = document.getElementById('timeline-chart');
        if (!ctx) return;
        
        if (this.charts.timeline) {
            this.charts.timeline.destroy();
        }
        
        this.charts.timeline = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Events Over Time',
                    data: [],
                    borderColor: 'rgba(0, 255, 159, 1)',
                    backgroundColor: 'rgba(0, 255, 159, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Rajdhani' }
                        },
                        grid: {
                            color: 'rgba(0, 255, 159, 0.1)'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#94a3b8',
                            font: { family: 'Rajdhani' }
                        },
                        grid: {
                            color: 'rgba(0, 255, 159, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        labels: {
                            color: '#e2e8f0',
                            font: { family: 'Rajdhani' }
                        }
                    }
                }
            }
        });
    }
    
    /**
     * Create source reliability chart
     */
    createSourceChart() {
        const ctx = document.getElementById('source-chart');
        if (!ctx) return;
        
        if (this.charts.source) {
            this.charts.source.destroy();
        }
        
        this.charts.source = new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: ['Social Media', 'News Feeds', 'Weather Alerts'],
                datasets: [{
                    data: [0, 0, 0],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(16, 185, 129, 0.6)',
                        'rgba(245, 158, 11, 0.6)'
                    ],
                    borderColor: [
                        'rgba(59, 130, 246, 1)',
                        'rgba(16, 185, 129, 1)',
                        'rgba(245, 158, 11, 1)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#e2e8f0',
                            font: { family: 'Rajdhani' }
                        }
                    }
                },
                scales: {
                    r: {
                        ticks: {
                            color: '#94a3b8',
                            backdropColor: 'transparent'
                        },
                        grid: {
                            color: 'rgba(0, 255, 159, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    /**
     * Update charts with new event data
     */
    updateCharts(event) {
        if (!event) return;
        
        // Update severity distribution
        const severity = event.analysis?.final_severity || 0;
        let severityCategory;
        if (severity < 4) severityCategory = 0; // Low
        else if (severity < 7) severityCategory = 1; // Medium
        else if (severity < 9) severityCategory = 2; // High
        else severityCategory = 3; // Critical
        
        if (this.charts.severity) {
            this.charts.severity.data.datasets[0].data[severityCategory]++;
            this.charts.severity.update('none');
        }
        
        // Update event types
        const eventType = event.event_type || 'unknown';
        this.eventData.types[eventType] = (this.eventData.types[eventType] || 0) + 1;
        
        if (this.charts.type) {
            this.charts.type.data.labels = Object.keys(this.eventData.types);
            this.charts.type.data.datasets[0].data = Object.values(this.eventData.types);
            this.charts.type.update('none');
        }
        
        // Update timeline
        const now = new Date();
        const timeLabel = now.toLocaleTimeString();
        
        if (this.charts.timeline) {
            // Keep last 20 data points
            if (this.charts.timeline.data.labels.length >= 20) {
                this.charts.timeline.data.labels.shift();
                this.charts.timeline.data.datasets[0].data.shift();
            }
            
            this.charts.timeline.data.labels.push(timeLabel);
            this.charts.timeline.data.datasets[0].data.push(severity);
            this.charts.timeline.update('none');
        }
        
        // Update sources
        const source = event.source || 'unknown';
        if (this.eventData.sources.hasOwnProperty(source)) {
            this.eventData.sources[source]++;
            
            if (this.charts.source) {
                this.charts.source.data.datasets[0].data = [
                    this.eventData.sources.social_media,
                    this.eventData.sources.news,
                    this.eventData.sources.weather
                ];
                this.charts.source.update('none');
            }
        }
    }
    
    /**
     * Reset all analytics data
     */
    resetAnalytics() {
        this.eventData = {
            severity: {},
            types: {},
            timeline: [],
            sources: { social_media: 0, news: 0, weather: 0 }
        };
        
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        
        this.initializeCharts();
    }
}

// Global instance
const analytics = new AnalyticsManager();

// Initialize charts when analytics page is viewed
document.addEventListener('DOMContentLoaded', () => {
    const analyticsTab = document.querySelector('[data-page="analytics"]');
    if (analyticsTab) {
        analyticsTab.addEventListener('click', () => {
            // Delay to ensure DOM is ready
            setTimeout(() => {
                if (!analytics.charts.severity) {
                    analytics.initializeCharts();
                }
            }, 100);
        }, { once: true });
    }
});
