import type { RespiratorySession, AirflowEvent } from '@/types';

export const respiratorySessions: RespiratorySession[] = [
  { id: 's1', date: '2026-12-20', startTime: '07:10 AM', durationMin: 12, type: 'Breathing check', avgBreathingRate: 14, regularityPct: 92, leftPct: 58, rightPct: 42, signalQuality: 'Good', events: 0, notes: 'Morning breathing check.' },
  { id: 's2', date: '2026-12-19', startTime: '11:05 PM', durationMin: 432, type: 'Overnight sleep', avgBreathingRate: 14, regularityPct: 88, leftPct: 54, rightPct: 46, signalQuality: 'Good', events: 3, notes: 'Overnight sleep recording (demo).' },
  { id: 's3', date: '2026-12-19', startTime: '06:40 AM', durationMin: 10, type: 'Breathing check', avgBreathingRate: 15, regularityPct: 85, leftPct: 61, rightPct: 39, signalQuality: 'Okay', events: 1, notes: 'A little uneven at the start.' },
  { id: 's4', date: '2026-12-18', startTime: '10:52 PM', durationMin: 405, type: 'Overnight sleep', avgBreathingRate: 14, regularityPct: 84, leftPct: 49, rightPct: 51, signalQuality: 'Good', events: 5, notes: 'More slowdowns than the night before.' },
  { id: 's5', date: '2026-12-16', startTime: '11:20 PM', durationMin: 448, type: 'Overnight sleep', avgBreathingRate: 14, regularityPct: 90, leftPct: 52, rightPct: 48, signalQuality: 'Okay', events: 2, notes: 'Overall steady night.' },
];

export const airflowEvents: AirflowEvent[] = [
  { id: 'e1', time: '01:12 AM', durationSec: 18, severity: 'Mild' },
  { id: 'e2', time: '02:47 AM', durationSec: 24, severity: 'Moderate' },
  { id: 'e3', time: '04:05 AM', durationSec: 12, severity: 'Mild' },
];

export const waveformSeed = Array.from({ length: 48 }, (_, i) => {
  const t = i / 48;
  const base = Math.sin(t * Math.PI * 4);
  return {
    i,
    left: Math.round((50 + base * 28 + Math.sin(t * 9) * 6) * 10) / 10,
    right: Math.round((44 + base * 22 + Math.cos(t * 8) * 5) * 10) / 10,
  };
});
