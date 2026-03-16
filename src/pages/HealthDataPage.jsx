import { Save, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import FormField from '../components/ui/FormField';
import Tabs from '../components/ui/Tabs';
import { useHealthApp } from '../context/HealthAppContext';
import { symptomObjectsFromInput, uniqueArrayFromInput } from '../utils/healthMetrics';

const tabItems = [
  { value: 'profile', label: 'Profile' },
  { value: 'symptoms', label: 'Symptoms' },
  { value: 'vitals', label: 'Vitals' },
  { value: 'lifestyle', label: 'Lifestyle' },
  { value: 'medicines', label: 'Medicines' },
];

function createInitialForm(user, latestLog) {
  return {
    date: latestLog?.date ?? new Date().toISOString().slice(0, 10),
    age: user.age ?? '',
    gender: user.gender ?? '',
    heightCm: user.heightCm ?? '',
    weightKg: user.weightKg ?? '',
    allergies: (user.allergies ?? []).join(', '),
    conditions: (user.conditions ?? []).join(', '),
    symptoms: (latestLog?.symptoms ?? []).map((item) => item.name).join(', '),
    notes: latestLog?.notes ?? '',
    bloodPressure: latestLog?.bloodPressure ?? user.baselineVitals.bloodPressure ?? '',
    sugarLevel: latestLog?.sugarLevel ?? user.baselineVitals.sugarLevel ?? '',
    restingHeartRate: latestLog?.restingHeartRate ?? user.baselineVitals.restingHeartRate ?? '',
    sleepHours: latestLog?.sleepHours ?? '',
    waterIntakeL: latestLog?.waterIntakeL ?? '',
    mood: latestLog?.mood ?? 3,
    activityMinutes: latestLog?.activityMinutes ?? '',
    medications: (user.medications ?? []).join(', '),
  };
}

export default function HealthDataPage() {
  const { user, latestLog, updateUserProfile, upsertDailyLog } = useHealthApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [savedMessage, setSavedMessage] = useState('');
  const [form, setForm] = useState(() => createInitialForm(user, latestLog));

  useEffect(() => {
    setForm(createInitialForm(user, latestLog));
  }, [user, latestLog]);

  const previewTags = useMemo(
    () => ({
      allergies: uniqueArrayFromInput(form.allergies),
      conditions: uniqueArrayFromInput(form.conditions),
      symptoms: uniqueArrayFromInput(form.symptoms),
      medications: uniqueArrayFromInput(form.medications),
    }),
    [form.allergies, form.conditions, form.symptoms, form.medications],
  );

  const updateField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const handleSave = () => {
    updateUserProfile({
      age: Number(form.age),
      gender: form.gender,
      heightCm: Number(form.heightCm),
      weightKg: Number(form.weightKg),
      allergies: uniqueArrayFromInput(form.allergies),
      conditions: uniqueArrayFromInput(form.conditions),
      medications: uniqueArrayFromInput(form.medications),
      baselineVitals: {
        bloodPressure: form.bloodPressure,
        sugarLevel: Number(form.sugarLevel),
        restingHeartRate: Number(form.restingHeartRate),
      },
    });

    upsertDailyLog({
      date: form.date,
      symptoms: symptomObjectsFromInput(form.symptoms),
      notes: form.notes,
      bloodPressure: form.bloodPressure,
      sugarLevel: Number(form.sugarLevel),
      restingHeartRate: Number(form.restingHeartRate),
      sleepHours: Number(form.sleepHours),
      waterIntakeL: Number(form.waterIntakeL),
      mood: Number(form.mood),
      activityMinutes: Number(form.activityMinutes),
    });

    setSavedMessage('Saved to local demo storage. This is where backend persistence will plug in.');
    window.setTimeout(() => setSavedMessage(''), 3200);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Health data"
        title="Profile + daily entry workspace"
        description="Update personal health information, save a daily log, and prepare cleaner inputs for your AI reports."
        action={
          <Button type="button" onClick={handleSave}>
            <Save className="h-4 w-4" />
            Save updates
          </Button>
        }
      />

      <DisclaimerBanner compact />

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-brand-700">Editable sections</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">Structured health inputs</h3>
            </div>
            <Tabs items={tabItems} activeTab={activeTab} onChange={setActiveTab} />
          </div>

          <div className="mt-6">
            {activeTab === 'profile' ? (
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  label="Age"
                  type="number"
                  value={form.age}
                  onChange={(event) => updateField('age', event.target.value)}
                />
                <FormField
                  label="Gender"
                  as="select"
                  value={form.gender}
                  onChange={(event) => updateField('gender', event.target.value)}
                  options={[
                    { value: '', label: 'Select' },
                    { value: 'Female', label: 'Female' },
                    { value: 'Male', label: 'Male' },
                    { value: 'Non-binary', label: 'Non-binary' },
                    { value: 'Prefer not to say', label: 'Prefer not to say' },
                  ]}
                />
                <FormField
                  label="Height (cm)"
                  type="number"
                  value={form.heightCm}
                  onChange={(event) => updateField('heightCm', event.target.value)}
                />
                <FormField
                  label="Weight (kg)"
                  type="number"
                  value={form.weightKg}
                  onChange={(event) => updateField('weightKg', event.target.value)}
                />
                <FormField
                  label="Allergies"
                  as="textarea"
                  className="md:col-span-2"
                  value={form.allergies}
                  onChange={(event) => updateField('allergies', event.target.value)}
                  placeholder="e.g. pollen, penicillin"
                />
                <FormField
                  label="Conditions"
                  as="textarea"
                  className="md:col-span-2"
                  value={form.conditions}
                  onChange={(event) => updateField('conditions', event.target.value)}
                  placeholder="e.g. asthma, migraine"
                />
              </div>
            ) : null}

            {activeTab === 'symptoms' ? (
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  label="Log date"
                  type="date"
                  value={form.date}
                  onChange={(event) => updateField('date', event.target.value)}
                />
                <div className="hidden md:block" />
                <FormField
                  label="Symptoms"
                  hint="Comma separated"
                  as="textarea"
                  className="md:col-span-2"
                  value={form.symptoms}
                  onChange={(event) => updateField('symptoms', event.target.value)}
                  placeholder="e.g. headache, fatigue, congestion"
                />
                <FormField
                  label="Notes"
                  as="textarea"
                  className="md:col-span-2"
                  value={form.notes}
                  onChange={(event) => updateField('notes', event.target.value)}
                  placeholder="Context, triggers, or any other observations..."
                />
              </div>
            ) : null}

            {activeTab === 'vitals' ? (
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  label="Blood pressure"
                  value={form.bloodPressure}
                  onChange={(event) => updateField('bloodPressure', event.target.value)}
                  placeholder="120/80"
                />
                <FormField
                  label="Sugar level"
                  type="number"
                  value={form.sugarLevel}
                  onChange={(event) => updateField('sugarLevel', event.target.value)}
                  placeholder="mg/dL"
                />
                <FormField
                  label="Resting heart rate"
                  type="number"
                  value={form.restingHeartRate}
                  onChange={(event) => updateField('restingHeartRate', event.target.value)}
                  placeholder="bpm"
                />
              </div>
            ) : null}

            {activeTab === 'lifestyle' ? (
              <div className="grid gap-4 md:grid-cols-2">
                <FormField
                  label="Sleep hours"
                  type="number"
                  step="0.1"
                  value={form.sleepHours}
                  onChange={(event) => updateField('sleepHours', event.target.value)}
                />
                <FormField
                  label="Water intake (L)"
                  type="number"
                  step="0.1"
                  value={form.waterIntakeL}
                  onChange={(event) => updateField('waterIntakeL', event.target.value)}
                />
                <FormField
                  label="Mood"
                  as="select"
                  value={form.mood}
                  onChange={(event) => updateField('mood', event.target.value)}
                  options={[
                    { value: 1, label: '1 — Low' },
                    { value: 2, label: '2 — Below average' },
                    { value: 3, label: '3 — Neutral' },
                    { value: 4, label: '4 — Good' },
                    { value: 5, label: '5 — Great' },
                  ]}
                />
                <FormField
                  label="Activity minutes"
                  type="number"
                  value={form.activityMinutes}
                  onChange={(event) => updateField('activityMinutes', event.target.value)}
                />
              </div>
            ) : null}

            {activeTab === 'medicines' ? (
              <div className="grid gap-4">
                <FormField
                  label="Medicines"
                  hint="Comma separated"
                  as="textarea"
                  value={form.medications}
                  onChange={(event) => updateField('medications', event.target.value)}
                  placeholder="e.g. Vitamin D, Cetirizine"
                />
              </div>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button type="button" onClick={handleSave}>
              <Save className="h-4 w-4" />
              Save updates
            </Button>
            {savedMessage ? <p className="text-sm text-emerald-600">{savedMessage}</p> : null}
          </div>
        </Card>

        <div className="space-y-5">
          <Card>
            <p className="text-sm font-medium text-brand-700">Live summary</p>
            <h3 className="mt-2 text-xl font-semibold text-slate-900">What will be saved</h3>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Profile</p>
                <p className="mt-2 text-sm text-slate-600">
                  {form.age} years • {form.gender || 'No gender set'} • {form.heightCm} cm • {form.weightKg} kg
                </p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Symptoms</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {previewTags.symptoms.length ? (
                    previewTags.symptoms.map((item) => (
                      <span key={item} className="rounded-full bg-brand-50 px-3 py-1.5 text-sm text-brand-700">
                        {item}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">No symptoms entered yet.</p>
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Vitals + lifestyle</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  BP {form.bloodPressure} • Sugar {form.sugarLevel} mg/dL • RHR {form.restingHeartRate} bpm • Sleep{' '}
                  {form.sleepHours}h • Water {form.waterIntakeL}L • Mood {form.mood}/5 • Activity {form.activityMinutes}m
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-900">Backend-ready note</p>
                <p className="text-sm text-slate-500">This page currently writes to local state only</p>
              </div>
            </div>

            <ul className="mt-5 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-brand-500" />
                <span>Connect profile fields to your user table or document model.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-brand-500" />
                <span>Save daily logs to a dedicated `health_logs` collection or table.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-brand-500" />
                <span>Feed saved data into the OpenAI-backed analysis and report endpoints.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
