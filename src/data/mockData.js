export const mockUserProfile = {
  id: 'user-001',
  firstName: 'Maya',
  lastName: 'Sharma',
  email: 'maya@healthscope.demo',
  age: 31,
  gender: 'Female',
  heightCm: 167,
  weightKg: 62,
  allergies: ['Pollen', 'Penicillin'],
  conditions: ['Seasonal asthma'],
  medications: ['Vitamin D', 'Cetirizine as needed'],
  healthGoals: ['Improve sleep consistency', 'Increase hydration', 'Build daily activity streak'],
  baselineVitals: {
    bloodPressure: '118/76',
    sugarLevel: 96,
    restingHeartRate: 72,
  },
};

export const mockDailyHealthLogs = [
  {
    id: 'log-2026-03-15',
    date: '2026-03-15',
    symptoms: [
      { name: 'Headache', severity: 1 },
      { name: 'Fatigue', severity: 1 },
    ],
    sleepHours: 7.3,
    waterIntakeL: 2.4,
    mood: 4,
    activityMinutes: 52,
    bloodPressure: '118/76',
    sugarLevel: 95,
    restingHeartRate: 71,
    notes: 'Felt steadier after a better sleep routine and a short evening walk.',
  },
  {
    id: 'log-2026-03-14',
    date: '2026-03-14',
    symptoms: [
      { name: 'Headache', severity: 1 },
      { name: 'Congestion', severity: 1 },
    ],
    sleepHours: 7.0,
    waterIntakeL: 2.2,
    mood: 4,
    activityMinutes: 45,
    bloodPressure: '119/77',
    sugarLevel: 96,
    restingHeartRate: 72,
    notes: 'Light congestion in the morning, improved after hydration.',
  },
  {
    id: 'log-2026-03-13',
    date: '2026-03-13',
    symptoms: [
      { name: 'Fatigue', severity: 2 },
      { name: 'Congestion', severity: 1 },
    ],
    sleepHours: 6.8,
    waterIntakeL: 2.1,
    mood: 3,
    activityMinutes: 38,
    bloodPressure: '120/79',
    sugarLevel: 97,
    restingHeartRate: 73,
    notes: 'Busy workday with mild fatigue by late afternoon.',
  },
  {
    id: 'log-2026-03-12',
    date: '2026-03-12',
    symptoms: [
      { name: 'Fatigue', severity: 2 },
      { name: 'Headache', severity: 2 },
    ],
    sleepHours: 6.4,
    waterIntakeL: 1.9,
    mood: 3,
    activityMinutes: 30,
    bloodPressure: '121/80',
    sugarLevel: 99,
    restingHeartRate: 74,
    notes: 'Headache after skipping lunch and sitting for long stretches.',
  },
  {
    id: 'log-2026-03-11',
    date: '2026-03-11',
    symptoms: [
      { name: 'Headache', severity: 2 },
      { name: 'Fatigue', severity: 2 },
      { name: 'Dry eyes', severity: 1 },
    ],
    sleepHours: 6.2,
    waterIntakeL: 1.8,
    mood: 3,
    activityMinutes: 26,
    bloodPressure: '122/80',
    sugarLevel: 101,
    restingHeartRate: 75,
    notes: 'Screen-heavy day, lower water intake than usual.',
  },
  {
    id: 'log-2026-03-10',
    date: '2026-03-10',
    symptoms: [
      { name: 'Headache', severity: 3 },
      { name: 'Fatigue', severity: 2 },
      { name: 'Congestion', severity: 2 },
    ],
    sleepHours: 5.9,
    waterIntakeL: 1.7,
    mood: 2,
    activityMinutes: 20,
    bloodPressure: '124/82',
    sugarLevel: 103,
    restingHeartRate: 76,
    notes: 'Late-night work sprint, morning congestion, low energy overall.',
  },
  {
    id: 'log-2026-03-09',
    date: '2026-03-09',
    symptoms: [
      { name: 'Headache', severity: 2 },
      { name: 'Stress', severity: 2 },
    ],
    sleepHours: 6.1,
    waterIntakeL: 1.8,
    mood: 2,
    activityMinutes: 18,
    bloodPressure: '123/81',
    sugarLevel: 102,
    restingHeartRate: 75,
    notes: 'Stress spike before a presentation.',
  },
  {
    id: 'log-2026-03-08',
    date: '2026-03-08',
    symptoms: [
      { name: 'Fatigue', severity: 3 },
      { name: 'Stress', severity: 2 },
    ],
    sleepHours: 5.7,
    waterIntakeL: 1.6,
    mood: 2,
    activityMinutes: 14,
    bloodPressure: '126/83',
    sugarLevel: 104,
    restingHeartRate: 77,
    notes: 'Felt run down after back-to-back meetings.',
  },
];

export const mockChats = [
  {
    id: 'chat-001',
    title: 'Symptom check-in',
    updatedAt: '2026-03-15T09:40:00.000Z',
    messages: [
      {
        id: 'msg-001',
        role: 'assistant',
        timestamp: '2026-03-15T09:40:00.000Z',
        content:
          "Hi Maya — I’m ready to help you organize your recent health updates. I can summarize symptoms, outline patterns, and help draft a report.",
      },
      {
        id: 'msg-002',
        role: 'user',
        timestamp: '2026-03-15T09:41:00.000Z',
        content: 'Can you quickly review my recent symptoms?',
      },
      {
        id: 'msg-003',
        role: 'assistant',
        timestamp: '2026-03-15T09:42:00.000Z',
        content:
          'Your recent logs show mild headaches and fatigue trending down. Sleep and hydration improved over the last three days, which lines up with better mood and activity.',
      },
    ],
  },
  {
    id: 'chat-002',
    title: 'Weekly trend review',
    updatedAt: '2026-03-14T16:10:00.000Z',
    messages: [
      {
        id: 'msg-004',
        role: 'assistant',
        timestamp: '2026-03-14T16:10:00.000Z',
        content:
          'I can help compare your weekly sleep, water intake, activity, and symptom pattern whenever you’re ready.',
      },
    ],
  },
];

export const mockReports = [
  {
    id: 'report-001',
    title: 'Weekly Health Overview',
    date: '2026-03-15',
    riskLevel: 'Moderate',
    summary:
      'Symptoms improved over the last 72 hours, but fatigue and headaches still appear after lower sleep and hydration days.',
    sections: {
      symptomsSummary:
        'Headache, fatigue, and occasional congestion were the most common symptoms this week. Severity peaked around March 10 and has gradually declined.',
      patternAnalysis:
        'Lower sleep duration and lower hydration aligned with worse headache severity, reduced mood, and lower activity. Improvement began after more consistent rest and water intake.',
      riskFactors: [
        'Inconsistent sleep below 6.5 hours on several days',
        'Hydration frequently under 2 liters earlier in the week',
        'Stress-heavy work schedule contributing to fatigue',
      ],
      recommendations: [
        'Aim for 7 to 7.5 hours of sleep for the next week',
        'Keep daily water intake above 2.2 liters',
        'Use short movement breaks during long work sessions',
        'Track recurring headaches after screen-heavy days',
      ],
      followUpNote:
        'Seek professional medical advice if headaches intensify, new symptoms appear, or symptoms continue despite lifestyle improvements.',
    },
  },
  {
    id: 'report-002',
    title: 'Recovery & Lifestyle Snapshot',
    date: '2026-03-12',
    riskLevel: 'Low',
    summary:
      'Lifestyle markers are improving overall, with activity and mood stabilizing as symptoms decline.',
    sections: {
      symptomsSummary:
        'Fatigue remained present but mostly mild. Congestion stayed intermittent and improved without escalation.',
      patternAnalysis:
        'When hydration stays above 2 liters and sleep remains steady, your mood and activity rise together.',
      riskFactors: [
        'Extended sedentary work blocks',
        'Occasional skipped meals during busy days',
      ],
      recommendations: [
        'Plan hydration reminders through the afternoon',
        'Add a 20-minute midday walk three times this week',
      ],
      followUpNote:
        'Maintain a consistent routine and continue documenting symptom changes to improve future report accuracy.',
    },
  },
  {
    id: 'report-003',
    title: 'Symptom Stability Check',
    date: '2026-03-09',
    riskLevel: 'Moderate',
    summary:
      'Stress and fatigue were elevated during the early part of the week, with headaches following the same pattern.',
    sections: {
      symptomsSummary:
        'Stress, fatigue, and headache were the most notable symptoms at the beginning of the observed period.',
      patternAnalysis:
        'Lower mood and low activity coincided with higher fatigue and stress scores.',
      riskFactors: [
        'Reduced movement',
        'Lower hydration',
        'High workload pressure',
      ],
      recommendations: [
        'Protect a short wind-down routine before bed',
        'Add a brief breathing or stretching break between meetings',
      ],
      followUpNote:
        'Monitor whether stress-triggered headaches continue after rest improves.',
    },
  },
];

export const initialAppState = {
  isAuthenticated: false,
  activeChatId: mockChats[0]?.id ?? null,
  user: mockUserProfile,
  dailyLogs: mockDailyHealthLogs,
  chats: mockChats,
  reports: mockReports,
};
