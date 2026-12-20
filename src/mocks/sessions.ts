import type { RespiratorySession, AirflowEvent } from '@/types';

export const respiratorySessions: RespiratorySession[] = [
  { id: 's1', date: '2026-12-20', startTime: '07:10 AM', durationMin: 12, type: 'Breathing', avgBreathingRate: 14.2, regularityPct: 92, leftPct: 58, rightPct: 42, signalQuality: 'Good', events: 0, notes: 'Morning baseline check.' },
  { id: 's2', date: '2026-12-19', startTime: '11:05 PM', durationMin: 432, type: 'Overnight', avgBreathingRate: 13.6, regularityPct: 88, leftPct: 54, rightPct: 46, signalQuality: 'Good', events: 3, notes: 'Overnight recording (demo).' },
  { id: 's3', date: '2026-12-19', startTime: '06:40 AM', durationMin: 10, type: 'Breathing', avgBreathingRate: 15.1, regularityPct: 85, leftPct: 61, rightPct: 39, signalQuality: 'Fair', events: 1, notes: 'Slightly irregular start.' },
  { id: 's4', date: '2026-12-18', startTime: '10:52 PM', durationMin: 405, type: 'Overnight', avgBreathingRate: 14.0, regularityPct: 84, leftPct: 49, rightPct: 51, signalQuality: 'Good', events: 5, notes: 'More events than prior night.' },
  { id: 's5', date: '2026-12-17', startTime: '08:15 PM', durationMin: 8, type: 'Relaxation', avgBreathingRate: 9.8, regularityPct: 96, leftPct: 55, rightPct: 45, signalQuality: 'Good', events: 0, notes: 'Guided slow breathing (demo).' },
  { id: 's6', date: '2026-12-16', startTime: '11:20 PM', durationMin: 448, type: 'Overnight', avgBreathingRate: 13.9, regularityPct: 90, leftPct: 52, rightPct: 48, signalQuality: 'Fair', events: 2, notes: 'Good overall signal.' },
];

export const airflowEvents: AirflowEvent[] = [
  { id: 'e1', time: '01:12 AM', durationSec: 18, severity: 'Mild', quality: 'Good' },
  { id: 'e2', time: '02:47 AM', durationSec: 24, severity: 'Moderate', quality: 'Good' },
  { id: 'e3', time: '04:05 AM', durationSec: 12, severity: 'Mild', quality: 'Fair' },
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
