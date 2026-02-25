import { Outlet } from 'react-router';
import { ErrorBoundaryPage } from '@alden-scientific/ui';

export default function ErrorBoundaryLayout() {
  return (
    <ErrorBoundaryPage>
      <Outlet />
    </ErrorBoundaryPage>
  );
}
