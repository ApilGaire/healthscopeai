import { calculateHealthScore, getActiveSymptoms, getLatestLog, getAverageMetric } from '../utils/healthMetrics';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

function wait(ms = 850) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function buildRiskLevel(score) {
  if (score < 65) {
    return 'High';
  }

  if (score < 82) {
    return 'Moderate';
  }

  return 'Low';
}

/**
 * TODO:
 * Replace the mock implementations below with secure backend calls, for example:
 *
 * return fetch(`${API_BASE_URL}/ai/analyze-health`, {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify(payload),
 * }).then((res) => res.json());
 *
 * Keep API keys on the server — never in the client.
 */
export async function summarizeSymptoms({ symptoms, recentLogs }) {
  void API_BASE_URL;
  await wait(650);

  const latestDate = getLatestLog(recentLogs)?.date;
  const symptomNames = symptoms.map((symptom) => symptom.name).join(', ') || 'no active symptoms';
  const sleepAverage = getAverageMetric(recentLogs.slice(0, 5), 'sleepHours').toFixed(1);

  return `Current symptom summary: ${symptomNames}. Based on your recent logs${
    latestDate ? ` through ${latestDate}` : ''
  }, your symptom burden looks mild to moderate overall. Average sleep over the last few days is ${sleepAverage} hours, so continuing sleep consistency may help keep symptoms stable.`;
}

export async function analyzeUserHealthData({ profile, logs }) {
  void API_BASE_URL;
  await wait(900);

  const latestLog = getLatestLog(logs);
  const healthScore = calculateHealthScore(logs);
  const activeSymptoms = getActiveSymptoms(logs);
  const avgWater = getAverageMetric(logs.slice(0, 7), 'waterIntakeL').toFixed(1);
  const avgActivity = Math.round(getAverageMetric(logs.slice(0, 7), 'activityMinutes'));
  const avgSleep = getAverageMetric(logs.slice(0, 7), 'sleepHours').toFixed(1);

  return {
    healthScore,
    overview: `${profile.firstName}'s current health score is ${healthScore}/100. The strongest signals this week are improving sleep, better hydration, and a lower symptom count over the last three entries.`,
    highlights: [
      `Average sleep: ${avgSleep} hours`,
      `Average hydration: ${avgWater}L`,
      `Average activity: ${avgActivity} minutes`,
      `Active symptoms right now: ${activeSymptoms.map((symptom) => symptom.name).join(', ') || 'none notable'}`,
    ],
    concerns: activeSymptoms.length
      ? [
          'Symptoms still show up on lower-rest days',
          'Busy work periods appear to reduce hydration and activity',
        ]
      : ['No major symptom spikes appear in the latest log'],
    nextSteps: [
      'Keep hydration above 2.2L for the next few days',
      'Protect a consistent sleep window',
      'Continue logging symptoms to improve report accuracy',
    ],
    latestVitals: latestLog
      ? {
          bloodPressure: latestLog.bloodPressure,
          sugarLevel: latestLog.sugarLevel,
          restingHeartRate: latestLog.restingHeartRate,
        }
      : profile.baselineVitals,
  };
}

export async function generateHealthReport({ profile, logs }) {
  void API_BASE_URL;
  await wait(1100);

  const analysis = await analyzeUserHealthData({ profile, logs });
  const latestLog = getLatestLog(logs);
  const activeSymptoms = getActiveSymptoms(logs);
  const riskLevel = buildRiskLevel(analysis.healthScore);

  return {
    id: `report-${Date.now()}`,
    title: 'AI Health Report',
    date: new Date().toISOString().slice(0, 10),
    riskLevel,
    summary: `${analysis.overview} ${
      activeSymptoms.length
        ? `Main symptoms to monitor: ${activeSymptoms.map((symptom) => symptom.name).join(', ')}.`
        : 'Current symptoms appear limited.'
    }`,
    sections: {
      symptomsSummary: activeSymptoms.length
        ? `Most recent symptoms include ${activeSymptoms
            .map((symptom) => `${symptom.name.toLowerCase()} (severity ${symptom.severity})`)
            .join(', ')}.`
        : 'No significant symptoms were logged in the latest entry.',
      patternAnalysis: `Hydration, sleep, and activity appear closely linked to symptom stability. ${
        latestLog ? `The latest log from ${latestLog.date}` : 'Recent entries'
      } suggests that stronger routines lead to a better wellness score.`,
      riskFactors: [
        'Inconsistent sleep timing may increase fatigue or headache frequency',
        'Lower hydration days correlate with symptom reappearance',
        'Screen-heavy or sedentary stretches may increase physical strain',
      ],
      recommendations: [
        'Maintain a stable bedtime routine for the next 7 days',
        'Aim for 2.2L to 2.5L of water daily',
        'Add 20 to 30 minutes of movement on lower-energy days',
        'Escalate to a clinician if symptoms intensify or change pattern',
      ],
      followUpNote:
        'This AI-generated report is informational only. Use it to support conversations with a qualified healthcare professional.',
    },
  };
}
