import { Activity, ArrowRight, Chrome, LineChart, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import FormField from '../components/ui/FormField';
import { useHealthApp } from '../context/HealthAppContext';

const featureList = [
  {
    icon: Sparkles,
    title: 'AI-assisted health conversations',
    description: 'Chat about symptoms, trends, and report generation in one place.',
  },
  {
    icon: LineChart,
    title: 'Daily logging + analytics',
    description: 'Track sleep, hydration, mood, activity, symptoms, and more.',
  },
  {
    icon: ShieldCheck,
    title: 'Hackathon-ready architecture',
    description: 'Mock state today, backend and OpenAI integration tomorrow.',
  },
];

export default function LoginPage() {
  const { login, isAuthenticated } = useHealthApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: 'maya@healthscope.demo',
    password: 'demo1234',
  });

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const handleLogin = (event) => {
    event.preventDefault();
    login({ email: form.email });
    navigate('/dashboard');
  };

  const handleGoogleLogin = () => {
    login({ email: 'maya.google@healthscope.demo' });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-medical-grid">
      <div className="mx-auto grid min-h-screen max-w-7xl gap-8 px-4 py-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-10">
        <div className="flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600 shadow-soft">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-sky-600 text-white">
                <Activity className="h-5 w-5" />
              </div>
              HealthScope AI
            </div>

            <div className="mt-8 max-w-2xl">
              <p className="text-sm font-medium text-brand-700">Minimal medical AI interface</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Monitor, understand, and present health data with confidence.
              </h1>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Built for fast demos and hackathons — with polished UX for AI chat, daily logs, reports, and trends.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {featureList.map((feature) => (
                <Card key={feature.title} className="bg-white/85">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <DisclaimerBanner />
          </div>
        </div>

        <div className="flex items-center justify-center">
          <Card className="w-full max-w-xl border-white/70 bg-white/95 p-6 sm:p-8">
            <div className="mb-6">
              <p className="text-sm font-medium text-brand-700">Sign in</p>
              <h2 className="mt-2 text-3xl font-semibold text-slate-900">Welcome back</h2>
              <p className="mt-2 text-sm text-slate-500">
                Use any demo credentials to enter the HealthScope AI workspace.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleLogin}>
              <FormField
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) => handleChange('email', event.target.value)}
                placeholder="you@example.com"
              />
              <FormField
                label="Password"
                type="password"
                value={form.password}
                onChange={(event) => handleChange('password', event.target.value)}
                placeholder="••••••••"
              />

              <Button type="submit" size="lg" className="w-full">
                Continue to dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="my-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">or</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <Button type="button" variant="secondary" size="lg" className="w-full" onClick={handleGoogleLogin}>
              <Chrome className="h-4 w-4" />
              Continue with Google
            </Button>

            <div className="mt-6 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4">
              <p className="text-sm font-medium text-slate-900">Demo credentials prefilled</p>
              <p className="mt-1 text-sm text-slate-500">
                This prototype uses local auth state only. Replace the handler with your backend auth flow later.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
