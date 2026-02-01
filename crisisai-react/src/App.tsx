/**
 * CrisisAI v3.0 - Main Application Component
 * Cyberpunk Aesthetic Design
 */

import React from 'react';
import { useCrisisStore } from './store/crisisStore';
import { useWebSocket } from './hooks/useWebSocket';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { LiveNewsPage } from './pages/LiveNewsPage';
import { AlertsPage } from './pages/AlertsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { MapPage } from './pages/MapPage';
import { SettingsPage } from './pages/SettingsPage';

// Icons
import { 
  LayoutDashboard, 
  Newspaper, 
  AlertTriangle, 
  BarChart3, 
  Map, 
  Settings,
  Wifi,
  WifiOff,
  Activity
} from 'lucide-react';

const App: React.FC = () => {
  const { isConnected } = useWebSocket();
  const currentPage = useCrisisStore((state) => state.currentPage);
  const setCurrentPage = useCrisisStore((state) => state.setCurrentPage);
  const alerts = useCrisisStore((state) => state.alerts);

  const unacknowledgedAlerts = alerts.filter((a) => !a.acknowledged).length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'live-news', label: 'Live News', icon: Newspaper },
    { id: 'alerts', label: 'Critical Alerts', icon: AlertTriangle, badge: unacknowledgedAlerts },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'map', label: 'Crisis Map', icon: Map },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'live-news':
        return <LiveNewsPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'map':
        return <MapPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-x-hidden">
      {/* Scanline Effect */}
      <div className="scanline"></div>
      
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 255, 255, 0.1) 2px,
            rgba(0, 255, 255, 0.1) 4px
          )`
        }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-gray-900/90 backdrop-blur-md border-b-2 border-cyan-500/30 sticky top-0 shadow-lg shadow-cyan-500/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center cyber-border">
                  <Activity className="w-8 h-8 text-white animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-black cyber-glow">
                  <span className="text-white">CRISIS</span>
                  <span className="text-cyan-400">AI</span>
                </h1>
                <p className="text-xs text-cyan-300 font-mono tracking-wider">COMMAND CENTER v3.0</p>
              </div>
            </div>

            {/* Connection Status */}
            <div className={`flex items-center gap-3 px-6 py-3 rounded-lg ${
              isConnected ? 'status-connected' : 'status-disconnected'
            }`}>
              {isConnected ? (
                <>
                  <Wifi className="w-5 h-5 text-white animate-pulse" />
                  <span className="text-sm font-bold text-white tracking-wide">
                    ONLINE
                  </span>
                </>
              ) : (
                <>
                  <WifiOff className="w-5 h-5 text-white" />
                  <span className="text-sm font-bold text-white tracking-wide">
                    OFFLINE
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="relative z-10 bg-gray-900/80 backdrop-blur-sm border-b border-cyan-500/20">
        <div className="container mx-auto px-6">
          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`
                    relative px-8 py-4 flex items-center gap-3 text-sm font-bold tracking-wide
                    border-b-3 transition-all duration-300 font-mono
                    ${
                      isActive
                        ? 'border-cyan-400 text-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/20'
                        : 'border-transparent text-gray-400 hover:text-cyan-300 hover:bg-cyan-400/5'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                  {item.label}
                  {item.badge && item.badge > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold animate-pulse shadow-lg shadow-red-500/50">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-8">
        <div className="data-stream">
          {renderPage()}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-900/80 backdrop-blur-sm border-t border-cyan-500/20 mt-12">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center text-sm text-gray-400 font-mono">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              <span>© 2025 CrisisAI Command Center v3.0 | CLASSIFIED</span>
            </div>
            <div className="flex gap-6">
              <span className="text-cyan-400">REAL-TIME MONITORING</span>
              <span>•</span>
              <span className="text-green-400">WEBSOCKET ACTIVE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
