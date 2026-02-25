/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Vite built-ins
  readonly MODE: string;
  readonly DEV: boolean;
  readonly PROD: boolean;
  readonly SSR: boolean;
  readonly BASE_URL: string;

  // API
  readonly VITE_API_URL: string;

  // Auth (Cognito) — consumed by configFromEnv() in @alden-scientific/auth
  readonly VITE_REGION: string;
  readonly VITE_USER_POOL_ID: string;
  readonly VITE_CLIENT_ID: string;
  readonly VITE_COGNITO_DOMAIN: string;
  readonly VITE_IDENTITY_POOL_ID: string;
  readonly VITE_DATA_BUCKET: string;
  readonly VITE_TOKEN_STORAGE_KEY: string;
  readonly VITE_LAST_SUB_KEY: string;
  readonly VITE_SCOPES: string;

  // Versioning (optional — used by @alden-scientific/auth for cache-busting)
  readonly VITE_CURRENT_UI: string;
  readonly VITE_CURRENT_DATA: string;

  // Optional — redirect member-role users to the member UI
  readonly VITE_MEMBER_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
