import { lazy, Suspense } from 'react';
import { Outlet, Route, Routes } from 'react-router';
import AuthGateLayout from '@/layouts/AuthGateLayout';
import AppShellLayout from '@/layouts/AppShellLayout';
import ErrorBoundaryLayout from '@/layouts/ErrorBoundaryLayout';
import { NotFoundPage } from '@alden-scientific/ui';
import { ROUTES } from '@/constants/routes';

const RouteSpinner = () => (
  <div className="h-full w-full flex items-center justify-center">
    <div className="w-10 h-10 border-4 border-gray-200 border-t-primary rounded-full animate-spin" />
  </div>
);

const HomePage = lazy(() => import('@/pages/HomePage'));

export const AppRouter = () => {
  return (
    <Routes>
      <Route Component={AuthGateLayout}>
        <Route Component={AppShellLayout}>
          <Route Component={ErrorBoundaryLayout}>
            <Route element={<Suspense fallback={<RouteSpinner />}><Outlet /></Suspense>}>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              {/* TODO: add your app's routes here */}
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Route>
      </Route>
    </Routes>
  );
};
