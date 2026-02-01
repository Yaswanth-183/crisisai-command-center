/**
 * WebSocket Hook - FIXED (No Duplicates)
 */

import { useEffect, useRef } from 'react';
import { useCrisisStore } from '../store/crisisStore';

const WS_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:8000';

export const useWebSocket = () => {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<number | undefined>(undefined);
  const reconnectAttempts = useRef(0);

  const {
    setConnected,
    addEvent,
    addRealNews,
    addAlert,
    setSituationSummary,
  } = useCrisisStore();

  const connect = () => {
    try {
      console.log('🔌 Attempting WebSocket connection to:', `${WS_URL}/ws/crisis`);
      const ws = new WebSocket(`${WS_URL}/ws/crisis`);

      ws.onopen = () => {
        console.log('✅ WebSocket CONNECTED');
        setConnected(true);
        reconnectAttempts.current = 0;
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          handleMessage(data);
        } catch (error) {
          console.error('❌ Error parsing WebSocket message:', error);
        }
      };

      ws.onclose = () => {
        console.log('❌ WebSocket DISCONNECTED');
        setConnected(false);

        if (reconnectAttempts.current < 5) {
          reconnectAttempts.current++;
          console.log(`🔄 Reconnecting... (${reconnectAttempts.current}/5)`);
          reconnectTimeoutRef.current = window.setTimeout(connect, 3000);
        } else {
          console.error('❌ Max reconnection attempts reached');
        }
      };

      ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
      };

      wsRef.current = ws;
    } catch (error) {
      console.error('❌ Failed to create WebSocket connection:', error);
    }
  };

  const handleMessage = (data: any) => {
    switch (data.type) {
      case 'connection':
        console.log('✅ Connection established:', data.client_id);
        break;

      case 'crisis_event':
        handleCrisisEvent(data);
        break;

      case 'situation_summary':
        console.log('📝 Situation summary received');
        setSituationSummary(data.summary);
        break;

      case 'heartbeat':
      case 'pong':
        // Keep-alive
        break;

      default:
        console.log('❓ Unknown message type:', data.type);
    }
  };

  const handleCrisisEvent = (data: any) => {
    const event = {
      ...data.event,
      analysis: data.analysis,
      genai: data.genai,
    };

    // Check if this is real news
    const isRealNews =
      event.source === 'real_news' ||
      event.metadata?.real_news === true;

    console.log('📊 Event received:', {
      id: event.event_id,
      type: event.event_type,
      source: event.source,
      isRealNews,
      severity: event.analysis?.final_severity,
      escalated: event.analysis?.escalated,
    });

    // IMPORTANT: Route to ONLY ONE destination
    if (isRealNews) {
      // Real news goes ONLY to Live News page
      console.log('📰 Routing to LIVE NEWS:', event.description?.substring(0, 50));
      addRealNews(event);
      
      // DO NOT add to alerts or crisis events!
      
    } else {
      // Simulated crisis events go to Dashboard
      console.log('🚨 Routing to DASHBOARD:', event.description?.substring(0, 50));
      addEvent(event);

      // ONLY add to alerts if it's critical AND escalated
      // (Critical alerts are for simulated events only, NOT real news)
      if (event.analysis?.escalated && event.analysis?.final_severity >= 8) {
        console.log('⚠️ ALSO routing to CRITICAL ALERTS (high severity)');
        addAlert(event);
      }
    }
  };

  useEffect(() => {
    console.log('🚀 Initializing WebSocket connection...');
    connect();

    return () => {
      console.log('🔌 Cleaning up WebSocket...');
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isConnected: useCrisisStore((state) => state.isConnected),
  };
};
