export type ConnectionState = 'disconnected' | 'searching' | 'connecting' | 'connected' | 'lost';
export type RecordingState = 'idle' | 'recording' | 'paused' | 'completed';

export interface RespiratorySession {
  id: string;
  date: string;
  startTime: string;
  durationMin: number;
  type: 'Breathing check' | 'Overnight sleep';
  avgBreathingRate: number;
  regularityPct: number;
  leftPct: number;
  rightPct: number;
  signalQuality: 'Good' | 'Okay' | 'Weak';
  events: number;
  notes?: string;
}

export interface AirflowEvent {
  id: string;
  time: string;
  durationSec: number;
  severity: 'Mild' | 'Moderate';
}

export interface ReportItem {
  id: string;
  title: string;
  period: string;
  type: 'Daily' | 'Weekly' | 'Session';
  summary: string;
}
