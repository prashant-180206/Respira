export type ConnectionState = 'disconnected' | 'searching' | 'connecting' | 'connected' | 'lost';
export type RecordingState = 'idle' | 'recording' | 'paused' | 'completed';

export interface Metric {
  label: string;
  value: string;
  unit?: string;
  note?: string;
  tone?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}

export interface RespiratorySession {
  id: string;
  date: string;
  startTime: string;
  durationMin: number;
  type: 'Breathing' | 'Overnight' | 'Relaxation';
  avgBreathingRate: number;
  regularityPct: number;
  leftPct: number;
  rightPct: number;
  signalQuality: 'Good' | 'Fair' | 'Poor';
  events: number;
  notes?: string;
}

export interface AirflowEvent {
  id: string;
  time: string;
  durationSec: number;
  severity: 'Mild' | 'Moderate';
  quality: 'Good' | 'Fair';
}

export interface SleepRecord {
  id: string;
  date: string;
  durationHrs: number;
  validHrs: number;
  avgRate: number;
  regularityPct: number;
  events: number;
  quality: 'Good' | 'Fair' | 'Poor';
  summary: string;
}

export interface HrvPoint {
  date: string;
  rmssd: number;
  sdnn: number;
  restingHr: number;
}

export interface LabResult {
  id: string;
  date: string;
  glucose: number;
  glucoseUnit: 'mg/dL' | 'mmol/L';
  insulin: number;
  hba1c?: number;
  notes?: string;
}

export interface ReportItem {
  id: string;
  title: string;
  period: string;
  type: 'Daily' | 'Weekly' | 'Monthly' | 'Session';
  summary: string;
}
