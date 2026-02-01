/**
 * CrisisAI Global State Store - FIXED (No Duplicates)
 */

import { create } from 'zustand';

export interface CrisisEvent {
  event_id: string;
  event_type: string;
  location: string;
  description: string;
  severity: number;
  confidence: number;
  source: string;
  timestamp: string;
  metadata?: {
    real_news?: boolean;
    outlet?: string;
    url?: string;
    verified?: boolean;
  };
  analysis: {
    final_severity: number;
    escalated: boolean;
    is_misinformation: boolean;
    misinformation_score: number;
  };
  genai?: {
    explanation: string;
  };
}

export interface Alert extends CrisisEvent {
  alertTime: Date;
  acknowledged: boolean;
}

interface CrisisStore {
  // Connection state
  isConnected: boolean;
  setConnected: (connected: boolean) => void;

  // Events
  events: CrisisEvent[];
  realNewsEvents: CrisisEvent[];
  alerts: Alert[];
  
  addEvent: (event: CrisisEvent) => void;
  addRealNews: (event: CrisisEvent) => void;
  addAlert: (event: CrisisEvent) => void;
  
  // UI state
  currentPage: string;
  setCurrentPage: (page: string) => void;
  
  // Filters
  eventFilter: 'all' | 'escalated' | 'high-severity';
  setEventFilter: (filter: 'all' | 'escalated' | 'high-severity') => void;
  
  // Alert management
  acknowledgeAlert: (index: number) => void;
  removeAlert: (index: number) => void;
  clearAllAlerts: () => void;
  
  // Situation summary
  situationSummary: string;
  setSituationSummary: (summary: string) => void;
}

export const useCrisisStore = create<CrisisStore>((set) => ({
  // Connection state
  isConnected: false,
  setConnected: (connected) => set({ isConnected: connected }),

  // Events
  events: [],
  realNewsEvents: [],
  alerts: [],

  // Add crisis event (simulated only, NOT real news)
  addEvent: (event) =>
    set((state) => {
      // Check for duplicates
      const exists = state.events.some(e => e.event_id === event.event_id);
      if (exists) {
        console.log('⚠️ Duplicate event blocked:', event.event_id);
        return state;
      }

      const newEvents = [event, ...state.events].slice(0, 50);
      console.log('✅ Added crisis event:', event.event_id, 'Total:', newEvents.length);
      return { events: newEvents };
    }),

  // Add real news (separate from crisis events)
  addRealNews: (event) =>
    set((state) => {
      // Check for duplicates
      const exists = state.realNewsEvents.some(e => e.event_id === event.event_id);
      if (exists) {
        console.log('⚠️ Duplicate news blocked:', event.event_id);
        return state;
      }

      const newNews = [event, ...state.realNewsEvents].slice(0, 20);
      console.log('✅ Added real news:', event.event_id, 'Total:', newNews.length);
      return { realNewsEvents: newNews };
    }),

  // Add critical alert (only for simulated crisis events, NOT real news)
  addAlert: (event) =>
    set((state) => {
      // Check for duplicates
      const exists = state.alerts.some(a => a.event_id === event.event_id);
      if (exists) {
        console.log('⚠️ Duplicate alert blocked:', event.event_id);
        return state;
      }

      const newAlert: Alert = {
        ...event,
        alertTime: new Date(),
        acknowledged: false,
      };

      console.log('🚨 Added critical alert:', event.event_id, 'Total:', state.alerts.length + 1);
      return { alerts: [newAlert, ...state.alerts] };
    }),

  // UI state
  currentPage: 'dashboard',
  setCurrentPage: (page) => set({ currentPage: page }),

  // Filters
  eventFilter: 'all',
  setEventFilter: (filter) => set({ eventFilter: filter }),

  // Alert management
  acknowledgeAlert: (index) =>
    set((state) => ({
      alerts: state.alerts.map((alert, i) =>
        i === index ? { ...alert, acknowledged: true } : alert
      ),
    })),

  removeAlert: (index) =>
    set((state) => ({
      alerts: state.alerts.filter((_, i) => i !== index),
    })),

  clearAllAlerts: () => set({ alerts: [] }),

  // Situation summary
  situationSummary: 'Monitoring all global crisis channels. Awaiting data...',
  setSituationSummary: (summary) => set({ situationSummary: summary }),
}));

// Computed selectors for stats (auto-calculating)
export const useStats = () => {
  const events = useCrisisStore((state) => state.events);
  
  const totalEvents = events.length;
  const escalatedEvents = events.filter((e) => e.analysis?.escalated).length;
  const avgSeverity = events.length > 0
    ? events.reduce((sum, e) => sum + (e.analysis?.final_severity || 0), 0) / events.length
    : 0;

  return {
    totalEvents,
    escalatedEvents,
    avgSeverity,
  };
};
