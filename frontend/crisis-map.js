/**
 * Crisis Map Module - Using Leaflet.js (FREE)
 * Shows real crisis locations on interactive map
 */

class CrisisMapManager {
    constructor() {
        this.map = null;
        this.markers = new Map();
        this.initialized = false;
    }
    
    /**
     * Initialize the map when Map page is viewed
     */
    initializeMap() {
        if (this.initialized) return;
        
        const mapContainer = document.getElementById('crisis-map');
        if (!mapContainer) return;
        
        try {
            // Create Leaflet map centered on world view
            this.map = L.map('crisis-map').setView([20, 0], 2);
            
            // Add free OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 18,
            }).addTo(this.map);
            
            this.initialized = true;
            console.log('✅ Crisis map initialized');
            
        } catch (error) {
            console.error('Map initialization failed:', error);
        }
    }
    
    /**
     * Add event marker to map
     */
    addEventMarker(event) {
        if (!this.initialized || !this.map) return;
        
        // Get coordinates for location (you can enhance this with geocoding API)
        const coords = this.getCoordinates(event.location);
        if (!coords) return;
        
        // Determine marker color based on severity
        let markerColor = 'green';
        if (event.analysis.final_severity >= 8) markerColor = 'red';
        else if (event.analysis.final_severity >= 6) markerColor = 'orange';
        
        // Create custom marker icon
        const markerIcon = L.divIcon({
            className: 'crisis-marker',
            html: `
                <div class="marker-pin" style="background-color: ${markerColor};">
                    <span class="marker-severity">${event.analysis.final_severity.toFixed(1)}</span>
                </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        // Create marker
        const marker = L.marker(coords, { icon: markerIcon }).addTo(this.map);
        
        // Create popup content
        const popupContent = `
            <div class="map-popup">
                <h4>${event.event_type.replace(/_/g, ' ').toUpperCase()}</h4>
                <p><strong>Location:</strong> ${event.location}</p>
                <p><strong>Severity:</strong> ${event.analysis.final_severity.toFixed(1)}/10</p>
                <p><strong>Source:</strong> ${event.source}</p>
                ${event.analysis.escalated ? '<p class="escalated-badge">⚠️ ESCALATED</p>' : ''}
                <p class="event-desc">${event.description}</p>
            </div>
        `;
        
        marker.bindPopup(popupContent);
        
        // Store marker with location key
        const locationKey = event.location;
        if (this.markers.has(locationKey)) {
            // Update existing marker
            this.markers.get(locationKey).setLatLng(coords);
            this.markers.get(locationKey).setIcon(markerIcon);
        } else {
            this.markers.set(locationKey, marker);
        }
    }
    
    /**
     * Get coordinates for location (basic mapping)
     * For production, use Geocoding API like Nominatim (free)
     */
    getCoordinates(location) {
        // Basic location to coordinates mapping
        const locationMap = {
            // Major cities
            'New York, NY': [40.7128, -74.0060],
            'Los Angeles, CA': [34.0522, -118.2437],
            'Chicago, IL': [41.8781, -87.6298],
            'Houston, TX': [29.7604, -95.3698],
            'Miami, FL': [25.7617, -80.1918],
            'Seattle, WA': [47.6062, -122.3321],
            'Boston, MA': [42.3601, -71.0589],
            'Denver, CO': [39.7392, -104.9903],
            'San Francisco, CA': [37.7749, -122.4194],
            'Atlanta, GA': [33.7490, -84.3880],
            
            // International
            'London, UK': [51.5074, -0.1278],
            'Tokyo, Japan': [35.6762, 139.6503],
            'Mumbai, India': [19.0760, 72.8777],
            'Sydney, Australia': [-33.8688, 151.2093],
            'Toronto, Canada': [43.6532, -79.3832],
            'Paris, France': [48.8566, 2.3522],
            'Berlin, Germany': [52.5200, 13.4050],
            'Beijing, China': [39.9042, 116.4074],
            'Moscow, Russia': [55.7558, 37.6173],
            'Delhi, India': [28.7041, 77.1025],
            
            // Regions
            'Florida Coast': [27.9506, -82.4572],
            'California': [36.7783, -119.4179],
            'Midwest USA': [41.8781, -93.0977],
            'Gulf Coast': [29.7589, -95.3677],
            'East Coast USA': [38.8072, -76.9842],
            'Caribbean Islands': [21.4691, -77.8895],
            'Pacific Northwest': [47.7511, -120.7401],
            'Southern Plains': [35.4676, -97.5164],
            'Northeast USA': [42.9334, -75.1644],
            'Southeast Asia': [13.7563, 100.5018],
            'European Coast': [51.5074, 3.7130],
            'Australian Coast': [-33.8688, 151.2093],
            
            // Countries
            'United States': [37.0902, -95.7129],
            'USA': [37.0902, -95.7129],
            'UK': [55.3781, -3.4360],
            'United Kingdom': [55.3781, -3.4360],
            'China': [35.8617, 104.1954],
            'India': [20.5937, 78.9629],
            'Russia': [61.5240, 105.3188],
            'Japan': [36.2048, 138.2529],
            'Germany': [51.1657, 10.4515],
            'France': [46.2276, 2.2137],
            'Brazil': [-14.2350, -51.9253],
            'Australia': [-25.2744, 133.7751],
            'Canada': [56.1304, -106.3468],
            'Mexico': [23.6345, -102.5528],
            'Global': [0, 0]
        };
        
        return locationMap[location] || null;
    }
    
    /**
     * Clear all markers
     */
    clearMarkers() {
        this.markers.forEach(marker => {
            this.map.removeLayer(marker);
        });
        this.markers.clear();
    }
}

// Global instance
const crisisMap = new CrisisMapManager();

// Initialize map when Map tab is clicked
document.addEventListener('DOMContentLoaded', () => {
    const mapTab = document.querySelector('[data-page="map"]');
    if (mapTab) {
        mapTab.addEventListener('click', () => {
            setTimeout(() => {
                if (!crisisMap.initialized) {
                    crisisMap.initializeMap();
                }
            }, 100);
        }, { once: true });
    }
});
