import {
  BarChart3,
  ClipboardPlus,
  FileText,
  HeartPulse,
  MessageSquareText,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import PageHeader from '../components/common/PageHeader';
import QuickActionCard from '../components/common/QuickActionCard';
import StatCard from '../components/common/StatCard';
import MiniTrendChart from '../components/charts/MiniTrendChart';
import SymptomBarChart from '../components/charts/SymptomBarChart';
import { buttonClasses } from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useHealthApp } from '../context/HealthAppContext';
import { formatLongDate, getTodayGreeting } from '../utils/healthMetrics';

export default function DashboardPage() {
  const {
    user,
    healthScore,
    activeSymptoms,
    latestReport,
    weeklyProgress,
    trendData,
    symptomBreakdown,
    latestLog,
  } = useHealthApp();

  return (
    <div>
      <PageHeader
        eyebrow={`${getTodayGreeting()}, ${user.firstName}`}
        title="Your health dashboard"
        description="A compact command center for tracking recent health changes, launching AI workflows, and presenting insights during a demo."
        action={
          <Link to="/reports" className={buttonClasses({ variant: 'primary', size: 'md' })}>
            <Sparkles className="h-4 w-4" />
            Generate report
          </Link>
        }
      />

      <DisclaimerBanner compact />

      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={HeartPulse}
          title="Health score"
          value={`${healthScore}/100`}
          caption="Calculated from symptoms, sleep, hydration, activity, and vitals."
          tone="brand"
        />
        <StatCard
          icon={ClipboardPlus}
          title="Active symptoms"
          value={activeSymptoms.length}
          caption={
            activeSymptoms.length
              ? activeSymptoms.map((symptom) => symptom.name).join(', ')
              : 'No notable symptoms in the latest log.'
          }
          tone="amber"
        />
        <StatCard
          icon={FileText}
          title="Last report"
          value={latestReport ? formatLongDate(latestReport.date) : 'Not yet generated'}
          caption={latestReport ? latestReport.riskLevel + ' risk summary available.' : 'Create your first AI report.'}
          tone="sky"
        />
        <StatCard
          icon={TrendingUp}
          title="Weekly progress"
          value={`${weeklyProgress > 0 ? '+' : ''}${weeklyProgress} pts`}
          caption="Recent three-day wellness score vs. the prior three-day window."
          tone="emerald"
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-5 lg:grid-cols-2">
          <QuickActionCard
            icon={MessageSquareText}
            title="Start AI Chat"
            description="Open a ChatGPT-style workspace to analyze symptoms and ask for next-step suggestions."
            to="/chat"
          />
          <QuickActionCard
            icon={ClipboardPlus}
            title="Add Daily Log"
            description="Capture profile updates, symptoms, vitals, lifestyle, and medicine details."
            to="/health-data"
          />
          <QuickActionCard
            icon={FileText}
            title="Generate Report"
            description="Create a polished, presentation-ready health report with risk levels and recommendations."
            to="/reports"
          />
          <QuickActionCard
            icon={BarChart3}
            title="View Analytics"
            description="Inspect charts for sleep, hydration, mood, activity, and symptom changes over time."
            to="/analytics"
          />
        </div>

        <Card>
          <p className="text-sm font-medium text-brand-700">Latest snapshot</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-900">Today’s summary</h3>
          <p className="mt-2 text-sm leading-7 text-slate-500">
            {latestLog?.notes ??
              'No daily note yet. Add a daily log entry to capture symptoms, vitals, and lifestyle signals.'}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-wide text-slate-400">Sleep</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{latestLog?.sleepHours ?? '--'}h</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-wide text-slate-400">Water</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{latestLog?.waterIntakeL ?? '--'}L</p>
            </div>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-xs uppercase tracking-wide text-slate-400">Activity</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{latestLog?.activityMinutes ?? '--'}m</p>
            </div>
          </div>

          <div className="mt-6 rounded-[24px] border border-brand-100 bg-brand-50/70 px-4 py-4">
            <p className="text-sm font-semibold text-slate-900">Suggested next step</p>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Use the AI Chat page to explain today’s symptom context, then generate a fresh report once you’ve saved a
              new daily log.
            </p>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <MiniTrendChart
          title="Weekly wellness trend"
          description="A quick preview of overall wellness score movement across recent entries."
          data={trendData}
          dataKey="wellness"
          suffix="/100"
          stroke="#0f766e"
          fill="#99f6e4"
        />

        <MiniTrendChart
          title="Hydration trend"
          description="Recent water intake pattern across your saved daily logs."
          data={trendData}
          dataKey="water"
          suffix="L"
          stroke="#2563eb"
          fill="#bfdbfe"
        />
      </div>

      <div className="mt-6">
        <SymptomBarChart
          title="Top symptom intensity"
          description="Most frequently logged symptoms based on the current demo data."
          data={symptomBreakdown}
        />
      </div>
    </div>
  );
}
