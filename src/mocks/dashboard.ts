export const dashboardMock = {
  user: { name: 'Aarav', avatar: 'A' },
  dateLabel: 'Sunday, Dec 20',
  greeting: 'Good morning',
  device: {
    name: 'Respira Nasal Sensor',
    status: 'connected' as const,
    batteryPct: 76,
    lastSync: 'Today, 7:42 AM',
  },
  respiratory: {
    avgRate: 14.2,
    regularity: 92,
    leftPct: 58,
    rightPct: 42,
    lastSession: 'Today, 7:10 AM',
  },
  sleep: {
    durationHrs: 7.2,
    events: 3,
    quality: 'Good' as const,
    summary: 'Mostly regular overnight breathing with a few brief airflow reductions.',
  },
  hrv: {
    rmssd: 42,
    sdnn: 61,
    restingHr: 64,
    trend: '+6% vs last week',
    deviceConnected: false,
  },
  metabolic: {
    glucose: 95,
    insulin: 9,
    hba1c: 5.4,
    date: 'Dec 12, 2026',
  },
  observations: [
    { id: 'o1', tone: 'success' as const, text: 'Breathing regularity stayed high in your last session.' },
    { id: 'o2', tone: 'warning' as const, text: '3 possible airflow reduction events flagged last night (demo data).' },
    { id: 'o3', tone: 'info' as const, text: 'Connect a compatible ECG/PPG device to view real HRV.' },
  ],
  weeklyBreathing: [
    { day: 'Mon', value: 14.8 }, { day: 'Tue', value: 15.1 }, { day: 'Wed', value: 14.4 },
    { day: 'Thu', value: 14.9 }, { day: 'Fri', value: 13.8 }, { day: 'Sat', value: 14.2 }, { day: 'Sun', value: 14.1 },
  ],
};
