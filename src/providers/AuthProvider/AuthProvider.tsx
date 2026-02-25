import React, { useCallback, useEffect, useState } from 'react';
import { useGlobalStore } from '@/store/global';
import { getTokensForSession, logout } from '@/authClient';
import { useGetMe } from '@/services/users';
import { AuthContext } from './context';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const setUser = useGlobalStore((s) => s.setUser);

  const [loading, setLoading] = useState(false);
  const [bootstrapping, setBootstrapping] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  const clearError = useCallback(() => setError(null), []);

  const handleLogout = useCallback(() => {
    setLoggingOut(true);
    logout();
  }, []);

  const { refetch: fetchMe } = useGetMe(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    // Token check lives outside try/finally so that returning early here does
    // NOT trigger setBootstrapping(false) — the spinner stays visible while the
    // identity-provider redirect is in flight.
    const tokens = await getTokensForSession({ autoRedirect: true });

    if (!tokens) {
      setLoading(false);
      return;
    }

    // Strip single-use OAuth params (?code, ?state, ?session_state) from the
    // browser URL now that the code exchange is complete.
    const cleanUrl = new URL(window.location.href);
    ['code', 'state', 'session_state'].forEach((p) => cleanUrl.searchParams.delete(p));
    window.history.replaceState({}, '', cleanUrl.pathname + (cleanUrl.search || ''));

    try {
      const { data: user, error: meError } = await fetchMe();

      if (meError) throw meError;
      if (!user) throw new Error('User data response was empty.');

      // Uncomment and configure if this app should redirect member-role users:
      // if (user.role === 'member') {
      //   window.location.href = import.meta.env.VITE_MEMBER_URL;
      //   return;
      // }

      setUser(user);
      setIsSuperAdmin(user.role === 'admin');
    } catch (err: unknown) {
      console.error('Failed to load user data:', err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
      setBootstrapping(false);
    }
  }, [fetchMe, setUser]);

  // One-time bootstrap on mount. loadData is intentionally omitted from deps:
  // React Query's refetch returns a new reference every render, so including it
  // would cause an infinite loop. The empty array correctly expresses the intent.
  useEffect(() => {
    loadData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AuthContext.Provider
      value={{
        loading,
        bootstrapping,
        loggingOut,
        error,
        isSuperAdmin,
        clearError,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
