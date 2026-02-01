import React from 'react';
import { useCrisisStore, useStats } from '../store/crisisStore';
import { AlertTriangle, TrendingUp, MapPin, Radio, Activity } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const events = useCrisisStore((state) => state.events);
  const stats = useStats();
  const situationSummary = useCrisisStore((state) => state.situationSummary);
  const eventFilter = useCrisisStore((state) => state.eventFilter);
  const setEventFilter = useCrisisStore((state) => state.setEventFilter);

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const filteredEvents = () => {
    switch (eventFilter) {
      case 'escalated':
        return events.filter((e) => e.analysis?.escalated);
      case 'high-severity':
        return events.filter((e) => e.analysis?.final_severity >= 7);
      default:
        return events;
    }
  };

  const criticalCount = events.filter((e) => e.analysis?.final_severity >= 8).length;
  const misinfoCount = events.filter((e) => e.analysis?.is_misinformation).length;

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="crisis-card rounded-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-mono tracking-wide">CRITICAL EVENTS</p>
              <p className="text-4xl font-black text-red-400 mt-2 cyber-glow">{criticalCount}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-red-400 animate-pulse" />
          </div>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-mono tracking-wide">ESCALATED</p>
              <p className="text-4xl font-black text-orange-400 mt-2">{stats.escalatedEvents}</p>
            </div>
            <TrendingUp className="w-12 h-12 text-orange-400" />
          </div>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-mono tracking-wide">MISINFORMATION</p>
              <p className="text-4xl font-black text-yellow-400 mt-2">{misinfoCount}</p>
            </div>
            <Radio className="w-12 h-12 text-yellow-400" />
          </div>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-cyan-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-mono tracking-wide">TOTAL EVENTS</p>
              <p className="text-4xl font-black text-cyan-400 mt-2">{stats.totalEvents}</p>
            </div>
            <Activity className="w-12 h-12 text-cyan-400" />
          </div>
        </div>
      </div>

      {/* Situation Summary */}
      <div className="crisis-card rounded-lg p-6">
        <h2 className="text-xl font-black text-cyan-400 mb-4 cyber-glow">AI SITUATION SUMMARY</h2>
        <p className="text-gray-300 leading-relaxed font-mono">{situationSummary}</p>
      </div>

      {/* Event Filters */}
      <div className="flex gap-2">
        {[
          { id: 'all', label: 'ALL EVENTS' },
          { id: 'escalated', label: 'ESCALATED' },
          { id: 'high-severity', label: 'HIGH SEVERITY' },
        ].map((filter) => (
          <button
            key={filter.id}
            onClick={() => setEventFilter(filter.id as any)}
            className={`px-6 py-3 rounded-lg font-bold transition-all font-mono tracking-wide ${
              eventFilter === filter.id
                ? 'neon-button text-white'
                : 'crisis-card text-gray-400 hover:text-cyan-300'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents().length === 0 ? (
          <div className="crisis-card rounded-lg p-12 text-center">
            <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-xl font-bold text-gray-400 font-mono">NO EVENTS YET</p>
            <p className="text-gray-500 mt-2">Events will appear here when backend connects</p>
            <p className="text-cyan-400 text-sm mt-4 font-mono">Check backend is running...</p>
          </div>
        ) : (
          filteredEvents().map((event) => (
            <div
              key={event.event_id}
              className={`crisis-card rounded-lg p-6 border-l-4 ${
                event.analysis?.final_severity >= 8
                  ? 'border-red-500'
                  : event.analysis?.final_severity >= 6
                  ? 'border-orange-500'
                  : 'border-cyan-500'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-black text-white font-mono">
                    {event.event_type.replace(/_/g, ' ').toUpperCase()}
                  </h3>
                  <p className="text-sm text-cyan-400 font-mono">📍 {event.location}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-cyan-400 cyber-glow">
                    {event.analysis?.final_severity?.toFixed(1) || 'N/A'}
                  </div>
                  <p className="text-xs text-gray-400 font-mono">SEVERITY</p>
                </div>
              </div>

              <p className="text-gray-300 mb-3">{event.description}</p>

              {event.genai?.explanation && (
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded p-3 mb-3">
                  <p className="text-sm text-gray-300 font-mono">
                    <span className="font-bold text-cyan-400">🤖 AI:</span>{' '}
                    {event.genai.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between text-sm font-mono">
                <div className="flex gap-4 text-gray-400">
                  <span>SOURCE: {event.source.toUpperCase()}</span>
                  <span>CONF: {(event.confidence * 100).toFixed(0)}%</span>
                </div>
                <span className="text-cyan-400">{formatTimeAgo(event.timestamp)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
