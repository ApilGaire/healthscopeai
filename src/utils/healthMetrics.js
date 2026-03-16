function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function parseBloodPressure(value = '120/80') {
  const [systolic, diastolic] = value.split('/').map((item) => Number(item.trim()));
  return {
    systolic: Number.isFinite(systolic) ? systolic : 120,
    diastolic: Number.isFinite(diastolic) ? diastolic : 80,
  };
}

export function formatShortDate(dateValue) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateValue));
}

export function formatLongDate(dateValue) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateValue));
}

export function formatDateTime(dateValue) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateValue));
}

export function getLatestLog(logs = []) {
  return [...logs].sort((a, b) => new Date(b.date) - new Date(a.date))[0] ?? null;
}

export function getActiveSymptoms(logs = []) {
  return getLatestLog(logs)?.symptoms?.filter((symptom) => symptom.severity > 0) ?? [];
}

export function calculateDailyWellness(log) {
  if (!log) {
    return 80;
  }

  const symptomPenalty = (log.symptoms ?? []).reduce((total, symptom) => total + symptom.severity * 3, 0);
  const sleepPenalty = log.sleepHours >= 7 ? 0 : (7 - log.sleepHours) * 6;
  const hydrationPenalty = log.waterIntakeL >= 2.2 ? 0 : (2.2 - log.waterIntakeL) * 8;
  const activityPenalty = log.activityMinutes >= 30 ? 0 : (30 - log.activityMinutes) * 0.45;
  const moodPenalty = (5 - log.mood) * 4;
  const { systolic, diastolic } = parseBloodPressure(log.bloodPressure);
  const pressurePenalty = Math.max(0, systolic - 120) * 0.5 + Math.max(0, diastolic - 80) * 0.8;
  const sugarPenalty = Math.max(0, Number(log.sugarLevel) - 100) * 0.9;
  const restingHeartPenalty = Math.max(0, Number(log.restingHeartRate) - 74) * 1.4;

  return Math.round(
    clamp(
      100 -
        symptomPenalty -
        sleepPenalty -
        hydrationPenalty -
        activityPenalty -
        moodPenalty -
        pressurePenalty -
        sugarPenalty -
        restingHeartPenalty,
      42,
      98,
    ),
  );
}

export function calculateHealthScore(logs = []) {
  const relevantLogs = logs.slice(0, 7);
  if (!relevantLogs.length) {
    return 82;
  }

  const total = relevantLogs.reduce((sum, log) => sum + calculateDailyWellness(log), 0);
  return Math.round(total / relevantLogs.length);
}

export function calculateWeeklyProgress(logs = []) {
  if (logs.length < 4) {
    return 0;
  }

  const sorted = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));
  const recent = sorted.slice(0, 3);
  const previous = sorted.slice(3, 6);

  const recentAverage = recent.reduce((sum, log) => sum + calculateDailyWellness(log), 0) / recent.length;
  const previousAverage = previous.reduce((sum, log) => sum + calculateDailyWellness(log), 0) / previous.length;

  return Math.round(recentAverage - previousAverage);
}

export function getAverageMetric(logs = [], key) {
  if (!logs.length) {
    return 0;
  }

  const total = logs.reduce((sum, log) => sum + Number(log[key] ?? 0), 0);
  return total / logs.length;
}

export function getTrendData(logs = []) {
  return [...logs]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((log) => ({
      date: formatShortDate(log.date),
      isoDate: log.date,
      sleep: Number(log.sleepHours),
      water: Number(log.waterIntakeL),
      mood: Number(log.mood),
      activity: Number(log.activityMinutes),
      symptoms: (log.symptoms ?? []).filter((symptom) => symptom.severity > 0).length,
      symptomBurden: (log.symptoms ?? []).reduce((sum, symptom) => sum + symptom.severity, 0),
      sugarLevel: Number(log.sugarLevel),
      wellness: calculateDailyWellness(log),
    }));
}

export function getSymptomBreakdown(logs = []) {
  const map = new Map();

  logs.forEach((log) => {
    (log.symptoms ?? []).forEach((symptom) => {
      const current = map.get(symptom.name) ?? 0;
      map.set(symptom.name, current + symptom.severity);
    });
  });

  return [...map.entries()]
    .map(([name, intensity]) => ({ name, intensity }))
    .sort((a, b) => b.intensity - a.intensity)
    .slice(0, 6);
}

export function getRiskTone(riskLevel = 'Low') {
  const normalized = riskLevel.toLowerCase();

  if (normalized === 'high') {
    return {
      label: 'High',
      classes: 'bg-rose-50 text-rose-700 border-rose-200',
    };
  }

  if (normalized === 'moderate') {
    return {
      label: 'Moderate',
      classes: 'bg-amber-50 text-amber-700 border-amber-200',
    };
  }

  return {
    label: 'Low',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };
}

export function getTimelineItems(logs = [], reports = []) {
  const logItems = logs.map((log) => ({
    id: `timeline-log-${log.id}`,
    date: log.date,
    type: 'Daily log',
    title: `${formatShortDate(log.date)} log saved`,
    detail: `${(log.symptoms ?? []).length} symptom entries, ${log.sleepHours}h sleep, ${log.waterIntakeL}L water`,
  }));

  const reportItems = reports.map((report) => ({
    id: `timeline-report-${report.id}`,
    date: report.date,
    type: 'Report',
    title: report.title,
    detail: `${report.riskLevel} risk • ${report.summary}`,
  }));

  return [...logItems, ...reportItems].sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getTodayGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 18) {
    return 'Good afternoon';
  }

  return 'Good evening';
}

export function uniqueArrayFromInput(value) {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .filter((item, index, array) => array.indexOf(item) === index);
}

export function symptomObjectsFromInput(value) {
  return uniqueArrayFromInput(value).map((name) => ({ name, severity: 1 }));
}
