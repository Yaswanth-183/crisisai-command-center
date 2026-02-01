import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RotateCcw } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [soundAlerts, setSoundAlerts] = useState(
    localStorage.getItem('soundAlerts') === 'true'
  );
  const [desktopNotifications, setDesktopNotifications] = useState(
    localStorage.getItem('desktopNotifications') === 'true'
  );
  const [autoSwitchAlerts, setAutoSwitchAlerts] = useState(
    localStorage.getItem('autoSwitchAlerts') !== 'false'
  );

  const handleSave = () => {
    localStorage.setItem('soundAlerts', soundAlerts.toString());
    localStorage.setItem('desktopNotifications', desktopNotifications.toString());
    localStorage.setItem('autoSwitchAlerts', autoSwitchAlerts.toString());
    alert('✅ Settings saved successfully!');
  };

  const handleReset = () => {
    if (window.confirm('Reset all settings to default?')) {
      localStorage.clear();
      setSoundAlerts(false);
      setDesktopNotifications(false);
      setAutoSwitchAlerts(true);
      alert('✅ Settings reset to default!');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-3xl font-black text-cyan-400 cyber-glow flex items-center gap-3">
          <SettingsIcon className="w-8 h-8" />
          SYSTEM SETTINGS
        </h2>
        <p className="text-gray-400 text-sm mt-1 font-mono">
          Configure alerts and notifications
        </p>
      </div>

      {/* Alerts & Notifications */}
      <div className="crisis-card rounded-lg p-6">
        <h3 className="text-lg font-bold text-cyan-400 mb-4 font-mono">
          ALERTS & NOTIFICATIONS
        </h3>
        <div className="space-y-4">
          <label className="flex items-center justify-between p-4 crisis-card rounded-lg hover:border-cyan-500/50 transition-all cursor-pointer">
            <div>
              <div className="font-bold text-white font-mono">Auto-switch to Alerts page</div>
              <div className="text-sm text-gray-400">
                Automatically switch to Alerts page when critical events occur
              </div>
            </div>
            <input
              type="checkbox"
              checked={autoSwitchAlerts}
              onChange={(e) => setAutoSwitchAlerts(e.target.checked)}
              className="w-5 h-5 accent-cyan-500"
            />
          </label>

          <label className="flex items-center justify-between p-4 crisis-card rounded-lg hover:border-cyan-500/50 transition-all cursor-pointer">
            <div>
              <div className="font-bold text-white font-mono">Sound notifications</div>
              <div className="text-sm text-gray-400">
                Play sound alerts for critical events
              </div>
            </div>
            <input
              type="checkbox"
              checked={soundAlerts}
              onChange={(e) => setSoundAlerts(e.target.checked)}
              className="w-5 h-5 accent-cyan-500"
            />
          </label>

          <label className="flex items-center justify-between p-4 crisis-card rounded-lg hover:border-cyan-500/50 transition-all cursor-pointer">
            <div>
              <div className="font-bold text-white font-mono">Desktop notifications</div>
              <div className="text-sm text-gray-400">
                Show browser notifications for critical events
              </div>
            </div>
            <input
              type="checkbox"
              checked={desktopNotifications}
              onChange={(e) => setDesktopNotifications(e.target.checked)}
              className="w-5 h-5 accent-cyan-500"
            />
          </label>
        </div>
      </div>

      {/* System Information */}
      <div className="crisis-card rounded-lg p-6">
        <h3 className="text-lg font-bold text-cyan-400 mb-4 font-mono">
          SYSTEM INFORMATION
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-gray-400 font-mono">VERSION</div>
            <div className="font-bold text-white font-mono">3.0.0</div>
          </div>
          <div>
            <div className="text-sm text-gray-400 font-mono">FRAMEWORK</div>
            <div className="font-bold text-white font-mono">React + TypeScript</div>
          </div>
          <div>
            <div className="text-sm text-gray-400 font-mono">BACKEND API</div>
            <div className="font-bold text-white font-mono text-xs">
              {process.env.REACT_APP_API_URL || 'http://localhost:8000'}
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-400 font-mono">WEBSOCKET</div>
            <div className="font-bold text-white font-mono text-xs">
              {process.env.REACT_APP_WS_URL || 'ws://localhost:8000'}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleSave}
          className="neon-button text-white px-6 py-3 rounded-lg font-bold transition-all font-mono flex items-center gap-2"
        >
          <Save className="w-5 h-5" />
          SAVE SETTINGS
        </button>
        <button
          onClick={handleReset}
          className="crisis-card hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-bold transition-all font-mono flex items-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          RESET TO DEFAULT
        </button>
      </div>
    </div>
  );
};
