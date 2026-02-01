/**
 * Crisis Map Page - WITH REAL WORKING LEAFLET MAP
 */

import React, { useEffect, useRef, useMemo } from 'react';
import { useCrisisStore } from '../store/crisisStore';
import { MapPin } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon issue with Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Location coordinates mapping
const LOCATION_COORDS: { [key: string]: [number, number] } = {
  'Tokyo': [35.6762, 139.6503],
  'New York': [40.7128, -74.0060],
  'London': [51.5074, -0.1278],
  'Paris': [48.8566, 2.3522],
  'Moscow': [55.7558, 37.6173],
  'Beijing': [39.9042, 116.4074],
  'Sydney': [-33.8688, 151.2093],
  'Mumbai': [19.0760, 72.8777],
  'Cairo': [30.0444, 31.2357],
  'Rio de Janeiro': [-22.9068, -43.1729],
  'Los Angeles': [34.0522, -118.2437],
  'Singapore': [1.3521, 103.8198],
  'Dubai': [25.2048, 55.2708],
  'Toronto': [43.6532, -79.3832],
  'Berlin': [52.5200, 13.4050],
  'Madrid': [40.4168, -3.7038],
  'Rome': [41.9028, 12.4964],
  'Seoul': [37.5665, 126.9780],
  'Bangkok': [13.7563, 100.5018],
  'Mexico City': [19.4326, -99.1332],
  'Istanbul': [41.0082, 28.9784],
  'Lagos': [6.5244, 3.3792],
  'Buenos Aires': [-34.6037, -58.3816],
  'Johannesburg': [-26.2041, 28.0473],
  'Chicago': [41.8781, -87.6298],
  'San Francisco': [37.7749, -122.4194],
  'Miami': [25.7617, -80.1918],
  'Seattle': [47.6062, -122.3321],
  'Boston': [42.3601, -71.0589],
  'Washington DC': [38.9072, -77.0369],
  'Hawaii': [21.3099, -157.8581],
  'Alaska': [61.2181, -149.9003],
  'Florida': [27.6648, -81.5158],
  'California': [36.7783, -119.4179],
  'Texas': [31.9686, -99.9018],
  'Arizona': [34.0489, -111.0937],
  'Nevada': [38.8026, -116.4194],
  'Colorado': [39.5501, -105.7821],
  'Oregon': [43.8041, -120.5542],
  'Washington': [47.7511, -120.7401],
};

export const MapPage: React.FC = () => {
  const events = useCrisisStore((state) => state.events);
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);

  const locationData = useMemo(() => {
    const counts: { [key: string]: number } = {};
    const severities: { [key: string]: number[] } = {};
    
    events.forEach((event) => {
      counts[event.location] = (counts[event.location] || 0) + 1;
      if (!severities[event.location]) severities[event.location] = [];
      severities[event.location].push(event.analysis?.final_severity || 0);
    });
    
    return Object.entries(counts)
      .map(([location, count]) => ({
        location,
        count,
        avgSeverity: severities[location].reduce((a, b) => a + b, 0) / severities[location].length,
        coords: LOCATION_COORDS[location],
      }))
      .filter(item => item.coords) // Only include locations we have coords for
      .sort((a, b) => b.count - a.count);
  }, [events]);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    console.log('🗺️ Initializing Leaflet map...');
    
    const map = L.map(mapContainerRef.current).setView([20, 0], 2);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    
    console.log('✅ Map initialized successfully');

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update markers when location data changes
  useEffect(() => {
    if (!mapRef.current) return;

    console.log('📍 Updating map markers, locations:', locationData.length);

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    locationData.forEach(({ location, count, avgSeverity, coords }) => {
      if (!coords) return;

      const color = avgSeverity >= 8 ? 'red' : avgSeverity >= 6 ? 'orange' : 'blue';
      
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background: ${color};
            width: ${20 + count * 3}px;
            height: ${20 + count * 3}px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 12px;
          ">
            ${count}
          </div>
        `,
        iconSize: [20 + count * 3, 20 + count * 3],
        iconAnchor: [(20 + count * 3) / 2, (20 + count * 3) / 2],
      });

      const marker = L.marker(coords, { icon })
        .addTo(mapRef.current!)
        .bindPopup(`
          <div style="font-family: monospace;">
            <strong>${location}</strong><br/>
            Events: ${count}<br/>
            Avg Severity: ${avgSeverity.toFixed(1)}/10
          </div>
        `);

      markersRef.current.push(marker);
    });

    // Fit bounds to show all markers
    if (locationData.length > 0) {
      const bounds = L.latLngBounds(locationData.map(d => d.coords!));
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }

    console.log('✅ Map markers updated:', markersRef.current.length);
  }, [locationData]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-black text-cyan-400 cyber-glow">CRISIS LOCATIONS MAP</h2>
        <p className="text-gray-400 text-sm mt-1 font-mono">
          Real-time geographic distribution • {locationData.length} active locations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* REAL WORKING MAP */}
        <div className="lg:col-span-2">
          <div className="crisis-card rounded-lg overflow-hidden" style={{ height: '500px' }}>
            <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
          </div>
        </div>

        {/* Location Sidebar */}
        <div className="crisis-card rounded-lg p-6">
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2 font-mono">
            <MapPin className="w-5 h-5" />
            ACTIVE LOCATIONS ({locationData.length})
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {locationData.length === 0 ? (
              <p className="text-gray-500 text-sm font-mono">No locations yet</p>
            ) : (
              locationData.map(({ location, count, avgSeverity }, index) => (
                <div
                  key={location}
                  className="flex justify-between items-center p-3 crisis-card rounded-lg hover:border-cyan-500/50 transition-all cursor-pointer"
                  onClick={() => {
                    const coords = LOCATION_COORDS[location];
                    if (coords && mapRef.current) {
                      mapRef.current.setView(coords, 10);
                    }
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${
                      avgSeverity >= 8 ? 'bg-red-500' : 
                      avgSeverity >= 6 ? 'bg-orange-500' : 
                      'bg-cyan-500'
                    }`} />
                    <span className="text-gray-300 font-mono text-sm">{location}</span>
                  </div>
                  <span className="bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-full text-xs font-bold font-mono border border-cyan-500/30">
                    {count}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="crisis-card rounded-lg p-6 border-l-4 border-cyan-500">
          <h3 className="text-sm font-bold text-gray-400 mb-2 font-mono">MAPPED LOCATIONS</h3>
          <p className="text-4xl font-black text-cyan-400 cyber-glow">{locationData.length}</p>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-orange-500">
          <h3 className="text-sm font-bold text-gray-400 mb-2 font-mono">HOTSPOT</h3>
          <p className="text-xl font-bold text-orange-400">
            {locationData[0]?.location || 'N/A'}
          </p>
          <p className="text-sm text-gray-400 mt-1 font-mono">
            {locationData[0]?.count || 0} events
          </p>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-cyan-500">
          <h3 className="text-sm font-bold text-gray-400 mb-2 font-mono">TOTAL EVENTS</h3>
          <p className="text-4xl font-black text-cyan-400">{events.length}</p>
        </div>
      </div>
    </div>
  );
};