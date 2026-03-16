import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/common/ProtectedRoute';
import AppShell from './components/layout/AppShell';
import { HealthAppProvider, useHealthApp } from './context/HealthAppContext';

const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const ChatPage = lazy(() => import('./pages/ChatPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const HealthDataPage = lazy(() => import('./pages/HealthDataPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));

function IndexRedirect() {
  const { isAuthenticated } = useHealthApp();

  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />;
}

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-medical-grid px-4">
      <div className="rounded-[28px] border border-slate-200 bg-white px-6 py-5 text-sm text-slate-500 shadow-soft">
        Loading HealthScope AI…
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HealthAppProvider>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<IndexRedirect />} />
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/health-data" element={<HealthDataPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Route>
          </Route>

          <Route path="*" element={<IndexRedirect />} />
        </Routes>
      </Suspense>
    </HealthAppProvider>
  );
}
