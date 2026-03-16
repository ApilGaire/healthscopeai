import {
  Activity,
  BarChart3,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  PlusSquare,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useHealthApp } from '../../context/HealthAppContext';
import { cn } from '../../utils/cn';
import Button, { buttonClasses } from '../ui/Button';

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'AI Chat', to: '/chat', icon: MessageSquareText },
  { label: 'Health Data', to: '/health-data', icon: PlusSquare },
  { label: 'Reports', to: '/reports', icon: FileText },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
];

export default function AppShell() {
  const { user, logout } = useHealthApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeLabel = useMemo(
    () => navigation.find((item) => location.pathname.startsWith(item.to))?.label ?? 'HealthScope AI',
    [location.pathname],
  );

  const sidebarContent = (
    <>
      <Link to="/dashboard" className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-sky-600 text-white shadow-soft">
          <Activity className="h-6 w-6" />
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-900">HealthScope AI</p>
          <p className="text-xs text-slate-500">Personal health copilot</p>
        </div>
      </Link>

      <nav className="mt-8 space-y-1.5">
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                isActive
                  ? 'bg-gradient-to-r from-brand-600 to-sky-600 text-white shadow-soft'
                  : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700',
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 rounded-[28px] border border-brand-100 bg-brand-50/70 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-brand-700 shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Hackathon demo mode</p>
            <p className="text-xs text-slate-500">Local storage + mock AI responses</p>
          </div>
        </div>

        <Link
          to="/chat"
          onClick={() => setMobileOpen(false)}
          className={buttonClasses({ variant: 'primary', size: 'md', className: 'mt-4 w-full' })}
        >
          Start AI Chat
        </Link>
      </div>

      <div className="mt-auto rounded-[28px] border border-slate-200 bg-white/90 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
            <UserRound className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
          </div>
        </div>

        <Button type="button" variant="secondary" size="md" className="mt-4 w-full" onClick={logout}>
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-medical-grid">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[300px] shrink-0 border-r border-slate-200/70 bg-white/70 p-6 backdrop-blur xl:flex xl:flex-col">
          {sidebarContent}
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 py-4 backdrop-blur xl:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 xl:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Workspace</p>
                <h2 className="text-lg font-semibold text-slate-900">{activeLabel}</h2>
              </div>
            </div>

            <Link to="/reports" className={buttonClasses({ variant: 'secondary', size: 'md' })}>
              <FileText className="h-4 w-4" />
              Latest reports
            </Link>
          </header>

          <main className="flex-1 px-4 py-6 xl:px-8 xl:py-8">
            <Outlet />

            <footer className="mt-8 rounded-[28px] border border-slate-200 bg-white/90 px-5 py-4 text-sm text-slate-500 shadow-soft">
              HealthScope AI is for informational support only and is not a replacement for professional medical
              advice, diagnosis, or treatment.
            </footer>
          </main>
        </div>
      </div>

      <div
        className={cn(
          'fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-sm transition xl:hidden',
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[88vw] max-w-[320px] flex-col border-r border-slate-200 bg-slate-50 p-6 transition-transform xl:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-500">Menu</p>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600"
            onClick={() => setMobileOpen(false)}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {sidebarContent}
      </aside>
    </div>
  );
}
