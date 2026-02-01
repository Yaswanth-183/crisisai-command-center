import React from 'react';
import { useCrisisStore } from '../store/crisisStore';
import { AlertTriangle, Check, X, Trash2 } from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const alerts = useCrisisStore((state) => state.alerts);
  const acknowledgeAlert = useCrisisStore((state) => state.acknowledgeAlert);
  const removeAlert = useCrisisStore((state) => state.removeAlert);
  const clearAllAlerts = useCrisisStore((state) => state.clearAllAlerts);

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const unacknowledgedCount = alerts.filter((a) => !a.acknowledged).length;

  if (alerts.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-black text-red-400">CRITICAL ALERTS</h2>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            High-severity escalated events
          </p>
        </div>
        
        <div className="crisis-card rounded-lg p-12 text-center">
          <Check className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-300 mb-2">NO CRITICAL ALERTS</h3>
          <p className="text-gray-400">Critical escalated events (severity ≥ 8.0) will appear here</p>
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg inline-block">
            <p className="text-green-400 font-mono text-sm">
              ✓ All systems nominal<br/>
              ✓ No immediate threats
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
          <h2 className="text-3xl font-black text-red-400 cyber-glow">CRITICAL ALERTS</h2>
          <p className="text-gray-400 text-sm mt-1 font-mono">
            {unacknowledgedCount} unacknowledged • {alerts.length} total
          </p>
        </div>
        {alerts.length > 0 && (
          <button
            onClick={clearAllAlerts}
            className="crisis-card hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all font-mono flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            CLEAR ALL
          </button>
        )}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.map((alert, index) => (
          <div
            key={`${alert.event_id}-${index}`}
            className={`crisis-card border-l-4 border-red-500 rounded-lg p-6 ${
              alert.acknowledged ? 'opacity-60' : 'critical-glitch'
            }`}
          >
            <div className="flex gap-6">
              {/* Severity Badge */}
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-red-500/20 border-2 border-red-500 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-black text-red-400 cyber-glow">
                      {alert.analysis?.final_severity?.toFixed(1) || 'N/A'}
                    </div>
                    <div className="text-xs text-red-300 font-mono">CRITICAL</div>
                  </div>
                </div>
              </div>

              {/* Alert Content */}
              <div className="flex-1">
                <h3 className="text-xl font-black text-white mb-2 font-mono">
                  {alert.event_type.replace(/_/g, ' ').toUpperCase()}
                </h3>
                <p className="text-gray-400 text-sm mb-2 font-mono">
                  📍 {alert.location} • ⏱️ {formatTimeAgo(alert.alertTime)}
                </p>
                <p className="text-gray-300 mb-3">{alert.description}</p>

                {alert.genai?.explanation && (
                  <div className="bg-cyan-500/5 border border-cyan-500/20 rounded p-3 mb-3">
                    <p className="text-sm text-gray-300 font-mono">
                      <span className="font-semibold text-cyan-400">🤖 AI ANALYSIS:</span>{' '}
                      {alert.genai.explanation}
                    </p>
                  </div>
                )}

                <div className="flex gap-2 mt-4">
                  {!alert.acknowledged ? (
                    <button
                      onClick={() => acknowledgeAlert(index)}
                      className="flex items-center gap-2 neon-button text-white px-4 py-2 rounded-lg transition-all font-mono"
                    >
                      <Check className="w-4 h-4" />
                      ACKNOWLEDGE
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-lg border border-green-500/30 font-mono">
                      <Check className="w-4 h-4" />
                      ACKNOWLEDGED
                    </div>
                  )}
                  <button
                    onClick={() => removeAlert(index)}
                    className="flex items-center gap-2 crisis-card hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-all font-mono"
                  >
                    <X className="w-4 h-4" />
                    REMOVE
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
