import { createApiClient } from '@alden-scientific/auth';
import { getTokensForSession, tryRefreshTokens, logout } from '@/authClient';

export const apiClient = createApiClient(import.meta.env.VITE_API_URL, {
  getTokens: () => getTokensForSession({ autoRedirect: false }),
  refreshTokens: tryRefreshTokens,
  onUnauthorized: logout,
});
