import React from 'react';
import { useCrisisStore } from '../store/crisisStore';
import { Newspaper, ExternalLink, MapPin, AlertTriangle, RefreshCw } from 'lucide-react';

export const LiveNewsPage: React.FC = () => {
  const realNewsEvents = useCrisisStore((state) => state.realNewsEvents);

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp);
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 8) return 'border-red-500';
    if (severity >= 6) return 'border-orange-500';
    return 'border-cyan-500';
  };

  if (realNewsEvents.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-black text-cyan-400 cyber-glow">LIVE WORLD NEWS</h2>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            Real-time news from verified sources
          </p>
        </div>
        
        <div className="crisis-card rounded-lg p-12 text-center">
          <RefreshCw className="w-16 h-16 text-cyan-400 mx-auto mb-4 animate-spin" />
          <h3 className="text-xl font-bold text-gray-300 mb-2">
            Waiting for real news...
          </h3>
          <p className="text-gray-400 mb-1">
            Real news from verified sources will appear here
          </p>
          <p className="text-gray-500 text-sm">
            Backend fetches news every ~30 seconds
          </p>
          <div className="mt-6 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg inline-block">
            <p className="text-cyan-400 font-mono text-sm">
              ✓ Backend must be running<br/>
              ✓ real_news.py configured<br/>
              ✓ WebSocket connected
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-cyan-400 cyber-glow">
            LIVE WORLD NEWS
          </h2>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            {realNewsEvents.length} verified articles • Auto-refreshing
          </p>
        </div>
        <div className="crisis-card px-4 py-2 rounded-lg">
          <p className="text-cyan-400 font-mono text-sm flex items-center gap-2">
            <RefreshCw className="w-4 h-4 animate-spin" />
            LIVE
          </p>
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 gap-6">
        {realNewsEvents.map((event, index) => (
          <div
            key={`${event.event_id}-${index}`}
            className={`crisis-card border-l-4 ${getSeverityColor(
              event.analysis?.final_severity || 0
            )} rounded-lg p-6 hover:shadow-lg hover:shadow-cyan-500/10 transition-all`}
          >
            {/* Header with Badge */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  {event.description.replace('📰 ', '')}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-400 font-mono">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4" />
                    Severity: {event.analysis?.final_severity?.toFixed(1) || 'N/A'}/10
                  </span>
                </div>
              </div>

              {/* Source Badge */}
              <div className="flex flex-col items-end gap-2">
                <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs font-semibold border border-cyan-500/30 font-mono">
                  {event.metadata?.outlet || 'NEWS SOURCE'}
                </span>
                {event.metadata?.verified && (
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/30 font-mono">
                    ✓ VERIFIED
                  </span>
                )}
              </div>
            </div>

            {/* AI Summary */}
            {event.genai?.explanation && (
              <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4 mb-4">
                <div className="flex items-start gap-2">
                  <span className="text-cyan-400 font-semibold text-sm font-mono">
                    🤖 AI ANALYSIS:
                  </span>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    {event.genai.explanation}
                  </p>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-gray-700">
              <span className="text-gray-500 text-sm font-mono">
                ⏱️ {formatTimeAgo(event.timestamp)}
              </span>

              <div className="flex items-center gap-3">
                {event.analysis?.escalated && (
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs font-semibold font-mono">
                    ⚠️ ESCALATED
                  </span>
                )}

                {event.metadata?.url && (
                  <a
                    href={event.metadata.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 neon-button text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all font-mono"
                  >
                    <ExternalLink className="w-4 h-4" />
                    READ ARTICLE
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
