import { Outlet } from 'react-router';
import { useTranslation } from 'react-i18next';
import { DataLoadErrorScreen, SpinnerScreen } from '@alden-scientific/ui';
import { useAuth } from '@/providers/AuthProvider';

export default function AuthGateLayout() {
  const { t } = useTranslation();
  const { loggingOut, bootstrapping, error, clearError, handleLogout } = useAuth();

  if (loggingOut) {
    return <SpinnerScreen message={t('common.signingOut')} />;
  }

  if (bootstrapping) {
    return <SpinnerScreen message={t('common.loading')} />;
  }

  if (error) {
    const handleErrorLogout = () => {
      clearError();
      handleLogout();
    };
    return <DataLoadErrorScreen error={error} onRetry={() => window.location.reload()} onLogout={handleErrorLogout} />;
  }

  return <Outlet />;
}
