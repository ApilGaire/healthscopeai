import { Activity, Droplets, History, MoonStar, SmilePlus, TimerReset, TrendingUp } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import TrendCard from '../components/charts/TrendCard';
import SymptomBarChart from '../components/charts/SymptomBarChart';
import Card from '../components/ui/Card';
import { useHealthApp } from '../context/HealthAppContext';

function average(values = []) {
  if (!values.length) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export default function AnalyticsPage() {
  const { trendData, timelineItems, symptomBreakdown } = useHealthApp();

  const avgSleep = average(trendData.map((item) => item.sleep)).toFixed(1);
  const avgWater = average(trendData.map((item) => item.water)).toFixed(1);
  const avgMood = average(trendData.map((item) => item.mood)).toFixed(1);
  const avgActivity = Math.round(average(trendData.map((item) => item.activity)));

  return (
    <div>
      <PageHeader
        eyebrow="Analytics"
        title="Health trend dashboard"
        description="Visualize symptoms, recovery behavior, and recent history through lightweight charts ready for a live demo."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <MoonStar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Average sleep</p>
              <p className="text-2xl font-semibold text-slate-900">{avgSleep}h</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
              <Droplets className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Average water</p>
              <p className="text-2xl font-semibold text-slate-900">{avgWater}L</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
              <SmilePlus className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Average mood</p>
              <p className="text-2xl font-semibold text-slate-900">{avgMood}/5</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Average activity</p>
              <p className="text-2xl font-semibold text-slate-900">{avgActivity}m</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <TrendCard
          title="Symptoms over time"
          description="Count of symptoms logged in each recent daily entry."
          data={trendData}
          dataKey="symptoms"
          stroke="#0f766e"
        />
        <TrendCard
          title="Sleep trend"
          description="Daily sleep duration tracked across recent logs."
          data={trendData}
          dataKey="sleep"
          suffix="h"
          stroke="#2563eb"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <TrendCard
          title="Water intake"
          description="Hydration trend in liters."
          data={trendData}
          dataKey="water"
          suffix="L"
          stroke="#0ea5e9"
        />
        <TrendCard
          title="Mood trend"
          description="Mood score from 1 to 5."
          data={trendData}
          dataKey="mood"
          suffix="/5"
          stroke="#d97706"
        />
        <TrendCard
          title="Activity trend"
          description="Movement time in minutes."
          data={trendData}
          dataKey="activity"
          suffix="m"
          stroke="#059669"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <SymptomBarChart
          title="Symptom intensity breakdown"
          description="Aggregate intensity across all recent logs."
          data={symptomBreakdown}
        />

        <Card>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <History className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">Timeline & history</h3>
              <p className="text-sm text-slate-500">Recent logs and generated report events.</p>
            </div>
          </div>

          <div className="space-y-4">
            {timelineItems.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                    {item.type === 'Report' ? <Activity className="h-4 w-4" /> : <TimerReset className="h-4 w-4" />}
                  </div>
                  <div className="mt-2 h-full w-px bg-slate-200" />
                </div>
                <div className="pb-4">
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">{item.type}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
