import { configFromEnv, createAuthClient } from '@alden-scientific/auth';

// TODO: trim to only the auth methods your app actually uses.
const auth = createAuthClient(configFromEnv(import.meta.env));

auth.ensureSiteConfig();

export const {
  getTokensForSession,
  tryRefreshTokens,
  logout,
  getIdPayload,
  getDefaultUiPath,
} = auth;
