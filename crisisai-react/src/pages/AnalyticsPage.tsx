/**
 * Analytics Page - WITH REAL WORKING CHARTS
 */

import React, { useMemo } from 'react';
import { useCrisisStore, useStats } from '../store/crisisStore';
import { BarChart3, TrendingUp, Activity } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const events = useCrisisStore((state) => state.events);
  const stats = useStats();

  // Severity distribution data for pie chart
  const severityData = useMemo(() => {
    const low = events.filter((e) => e.analysis?.final_severity < 5).length;
    const medium = events.filter((e) => e.analysis?.final_severity >= 5 && e.analysis?.final_severity < 7).length;
    const high = events.filter((e) => e.analysis?.final_severity >= 7 && e.analysis?.final_severity < 8).length;
    const critical = events.filter((e) => e.analysis?.final_severity >= 8).length;

    return [
      { name: 'Low (0-5)', value: low, color: '#10b981' },
      { name: 'Medium (5-7)', value: medium, color: '#eab308' },
      { name: 'High (7-8)', value: high, color: '#f97316' },
      { name: 'Critical (8-10)', value: critical, color: '#ef4444' },
    ];
  }, [events]);

  // Event types data for bar chart
  const eventTypesData = useMemo(() => {
    const types: { [key: string]: number } = {};
    events.forEach((event) => {
      const type = event.event_type?.replace(/_/g, ' ').toUpperCase() || 'UNKNOWN';
      types[type] = (types[type] || 0) + 1;
    });

    return Object.entries(types)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [events]);

  // Timeline data (last 10 events)
  const timelineData = useMemo(() => {
    return events
      .slice(0, 10)
      .reverse()
      .map((event, index) => ({
        index: index + 1,
        severity: event.analysis?.final_severity || 0,
        name: `Event ${index + 1}`,
      }));
  }, [events]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-black text-cyan-400 cyber-glow">ANALYTICS & INSIGHTS</h2>
        <p className="text-gray-400 text-sm mt-1 font-mono tracking-wide">
          REAL-TIME CRISIS DATA ANALYSIS • {events.length} EVENTS TRACKED
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="crisis-card rounded-lg p-6 border-l-4 border-cyan-500">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-6 h-6 text-cyan-400" />
            <h3 className="text-sm font-bold text-gray-400 font-mono">TOTAL EVENTS</h3>
          </div>
          <p className="text-5xl font-black text-cyan-400 cyber-glow">{stats.totalEvents}</p>
          <p className="text-xs text-gray-500 mt-2 font-mono">All tracked events</p>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-orange-400" />
            <h3 className="text-sm font-bold text-gray-400 font-mono">ESCALATED</h3>
          </div>
          <p className="text-5xl font-black text-orange-400">{stats.escalatedEvents}</p>
          <p className="text-xs text-gray-500 mt-2 font-mono">
            {stats.totalEvents > 0 ? ((stats.escalatedEvents / stats.totalEvents) * 100).toFixed(1) : 0}% escalation rate
          </p>
        </div>

        <div className="crisis-card rounded-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center gap-3 mb-2">
            <BarChart3 className="w-6 h-6 text-red-400" />
            <h3 className="text-sm font-bold text-gray-400 font-mono">AVG SEVERITY</h3>
          </div>
          <p className="text-5xl font-black text-red-400">{stats.avgSeverity.toFixed(1)}</p>
          <p className="text-xs text-gray-500 mt-2 font-mono">Out of 10.0 maximum</p>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="crisis-card rounded-lg p-12 text-center">
          <Activity className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-xl font-bold text-gray-400 font-mono">NO DATA YET</p>
          <p className="text-gray-500 mt-2">Charts will appear when events start arriving</p>
          <p className="text-cyan-400 text-sm mt-4 font-mono">Waiting for backend connection...</p>
        </div>
      ) : (
        <>
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Severity Distribution - Pie Chart */}
            <div className="crisis-card rounded-lg p-6">
              <h3 className="text-lg font-bold text-cyan-400 mb-4 font-mono flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                SEVERITY DISTRIBUTION
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={severityData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ name, percent }) => 
                      percent > 0 ? `${name}: ${(percent * 100).toFixed(0)}%` : ''
                    }
                  >
                    {severityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #06b6d4',
                      borderRadius: '8px',
                      fontFamily: 'monospace'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Event Types - Bar Chart */}
            <div className="crisis-card rounded-lg p-6">
              <h3 className="text-lg font-bold text-cyan-400 mb-4 font-mono flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                TOP EVENT TYPES
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={eventTypesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#9ca3af" 
                    tick={{ fontSize: 10, fontFamily: 'monospace' }}
                    angle={-45}
                    textAnchor="end"
                    height={100}
                  />
                  <YAxis stroke="#9ca3af" tick={{ fontFamily: 'monospace' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #06b6d4',
                      borderRadius: '8px',
                      fontFamily: 'monospace'
                    }} 
                  />
                  <Bar dataKey="value" fill="#06b6d4" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Timeline Chart */}
          <div className="crisis-card rounded-lg p-6">
            <h3 className="text-lg font-bold text-cyan-400 mb-4 font-mono flex items-center gap-2">
              <Activity className="w-5 h-5" />
              SEVERITY TIMELINE (LAST 10 EVENTS)
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="name" 
                  stroke="#9ca3af" 
                  tick={{ fontFamily: 'monospace' }}
                />
                <YAxis 
                  domain={[0, 10]} 
                  stroke="#9ca3af" 
                  tick={{ fontFamily: 'monospace' }}
                  label={{ value: 'Severity', angle: -90, position: 'insideLeft', style: { fill: '#9ca3af' } }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #06b6d4',
                    borderRadius: '8px',
                    fontFamily: 'monospace'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="severity" 
                  stroke="#06b6d4" 
                  strokeWidth={3}
                  dot={{ fill: '#06b6d4', r: 5 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Event Type List */}
          <div className="crisis-card rounded-lg p-6">
            <h3 className="text-lg font-bold text-cyan-400 mb-4 font-mono">ALL EVENT TYPES</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {eventTypesData.map((item, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center p-3 bg-gray-800/50 rounded border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
                >
                  <span className="text-gray-300 font-mono text-sm">{item.name}</span>
                  <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-sm font-bold font-mono border border-cyan-500/30">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
