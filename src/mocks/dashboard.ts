export const dashboardMock = {
  user: { name: 'Aarav', avatar: 'A' },
  dateLabel: 'Sunday, 20 Dec 2026',
  greeting: 'Good morning',
  device: {
    name: 'Respira Nasal Sensor',
    status: 'connected' as const,
    batteryPct: 76,
    lastSync: 'Today, 7:42 AM',
  },
  breathing: {
    breathsPerMin: 14,
    regularity: 92,
    leftPct: 58,
    rightPct: 42,
    lastSession: 'Today, 7:10 AM',
    summary: 'Your breathing looked steady in the last check.',
  },
  sleep: {
    durationHrs: 7.2,
    events: 3,
    quality: 'Good' as const,
    summary: 'Mostly steady breathing during sleep. A few short breathing slowdowns were noticed.',
  },
  observations: [
    { id: 'o1', tone: 'success' as const, text: 'Your breathing was steady in your last check.' },
    { id: 'o2', tone: 'warning' as const, text: '3 short breathing slowdowns were noticed during last night\'s sleep (demo).' },
    { id: 'o3', tone: 'info' as const, text: 'For best results, wear the nasal sensor comfortably and keep it connected.' },
  ],
  weeklyBreathing: [
    { day: 'Mon', value: 15 }, { day: 'Tue', value: 15 }, { day: 'Wed', value: 14 },
    { day: 'Thu', value: 15 }, { day: 'Fri', value: 14 }, { day: 'Sat', value: 14 }, { day: 'Sun', value: 14 },
  ],
};
