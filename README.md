# Alden App Template

<!-- TODO: Rename this heading and update the description for your new app -->

Production-ready starter boilerplate for building new Alden Insights frontend applications. Establishes architectural conventions, authentication patterns, and code quality standards shared across all apps.

This is a **GitHub template repository** -- click "Use this template" to create a new repo, then run `./setup.sh` to personalize it.

## Creating a New App

### Option A: GitHub UI (creates a repo)

1. Go to this repository on GitHub
2. Click the **"Use this template"** button (blue, top right)
3. Select **"Create a new repository"**
4. Choose owner, repo name, and visibility
5. Click **"Create repository"**
6. Clone and set up locally:

```bash
git clone git@github.com:alden-scientific/<your-repo>.git
cd <your-repo>
./setup.sh
```

### Option B: GitHub CLI (creates a repo)

```bash
gh repo create alden-scientific/<your-repo> \
  --template alden-scientific/alden-insights-template \
  --private \
  --clone

cd <your-repo>
./setup.sh
```

### Option C: Local only with `degit` (no repo created)

Scaffolds the template locally without creating a GitHub repository. Useful for testing or prototyping before committing to a repo.

> **Note:** `degit` downloads via a public tarball URL. The template repository must have **public** visibility for this to work. If the repo is private, use Option D instead.

```bash
npx degit alden-scientific/alden-insights-template my-new-app
cd my-new-app
git init
./setup.sh
```

### Option D: Copy from local clone

If you already have this template cloned locally, copy it directly:

```bash
cp -r /path/to/alden-insights-template my-new-app
cd my-new-app
rm -rf .git
git init
./setup.sh
```

### What `setup.sh` Does

The interactive setup script handles all personalization in one step:

1. Prompts for your app name (e.g. "My Dashboard")
2. Derives a slug (`my-dashboard`) and replaces all placeholders across `package.json`, `index.html`, `manifest.json`, and source files
3. Copies `.npmrc.example` -> `.npmrc` and `.env.example` -> `.env`
4. Optionally runs `pnpm install`
5. Optionally removes itself (single-use script)

### Post-Setup Checklist

After running `setup.sh`, complete these steps:

1. **Fill in `.env`** with your Cognito and API values (see [Environment Variables](#environment-variables))
2. **Set up `.npmrc`** -- export `NPM_TOKEN` in `~/.zshrc` ([generate a PAT](https://github.com/settings/tokens) with `read:packages` scope)
3. **Replace favicons** in `public/favicon/` with your own branding
4. **Update `README.md`** with your app's description (remove the TODO comment at the top)
5. **Enable CI** -- grant the new repo read access to `@alden-scientific/auth` and `@alden-scientific/ui` packages (see [CI setup notes](.github/workflows/ci.yml)), then enable Actions in repo Settings
6. **Start developing**: `pnpm dev` (runs at http://localhost:5173)

> **Prerequisites:** Node.js 24+, pnpm 10+, and `NPM_TOKEN` exported in your shell. See [CONTRIBUTING.md](CONTRIBUTING.md) for full setup details.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Vite dev server with HMR |
| `pnpm build` | Type-check + production build to `dist/` |
| `pnpm lint` | ESLint check |
| `pnpm test` | Run Vitest test suites |
| `pnpm vitest run <path>` | Run a single test file |
| `pnpm preview` | Preview production build locally |

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | React 19 |
| Bundler | rolldown-vite (Vite + Rolldown) |
| Language | TypeScript 5.9 (strict mode) |
| Styling | Tailwind CSS v4, Bootstrap Icons |
| Routing | React Router v7 |
| Server State | TanStack Query v5 (5-min stale time, 1 retry) |
| Client State | Zustand v5 with devtools + persist middleware |
| Auth | Cognito OAuth2 via @alden-scientific/auth |
| HTTP Client | @alden-scientific/auth with auth interceptor + token refresh |
| UI Components | @alden-scientific/ui shared library |
| i18n | i18next with browser language detection |
| Error Handling | React Error Boundary via @alden-scientific/ui |
| Testing | Vitest + @testing-library/react |
| Code Quality | ESLint 10, Prettier, Husky + lint-staged |
| Compiler | React Compiler (babel-plugin-react-compiler) |

## Architecture

### Layout Hierarchy

```
AuthGateLayout              <- Auth guard: spinner, error screen, retry/logout
  AppShellLayout             <- Sidebar + AppHeader (from @alden-scientific/ui, collapsible, persisted)
    ErrorBoundaryLayout       <- React Error Boundary
      Suspense                 <- Lazy-load boundary (spinner fallback)
        /                       -> HomePage (lazy)
        *                       -> NotFoundPage
```

Page components are lazy-loaded via `React.lazy()` for route-level code splitting. The shell (sidebar + header) remains visible while page chunks load.

### Auth Bootstrap Flow

1. Mount -> `getTokensForSession({ autoRedirect: true })`
2. No tokens -> redirect to Cognito hosted UI
3. OAuth callback -> exchange code for tokens, store in localStorage
4. Clean URL (strip `?code`, `?state`, `?session_state`)
5. `GET /api/v1/users/me` -> store user in Zustand
6. Check `isSuperAdmin` flag from role
7. Error -> show error screen with retry + logout

### Zustand Stores

| Store | localStorage Key | State |
|-------|-----------------|-------|
| `useGlobalStore` | -- | `user: User \| null`, `setUser()`, `getUser()` |
| `useSidebarStore` | `my-app-sidebar` | `collapsed: boolean`, `toggle()` |

### API Client

```typescript
import { apiClient } from '@/services/apiClient';

// Pre-configured with:
// - Auto token injection (Authorization header)
// - Token refresh on 401 with request queuing
// - Logout on unrecoverable auth failure
const { data } = await apiClient.get<User>('api/v1/users/me');
```

### i18n Setup

Two namespaces pre-configured:
- `translations` -- app-specific strings (edit `src/i18n/locales/en.ts`)
- `ui` -- @alden-scientific/ui component strings (auto-registered)

## Extending the Template

### Adding Pages

```typescript
// 1. Create page component
// src/pages/UsersPage.tsx
export default function UsersPage() {
  return <div>Users</div>;
}

// 2. Add route constant
// src/helpers/routes.ts
export const ROUTES = {
  HOME: '/',
  USERS: '/users',
} as const;

// 3. Register lazy route
// src/navigation/router.tsx
const UsersPage = lazy(() => import('@/pages/UsersPage'));
// ... inside the Suspense route:
<Route path={ROUTES.USERS} element={<UsersPage />} />
```

### Adding Services

```typescript
// src/services/users/types.ts
export interface User {
  id: string;
  name: string;
}

// src/services/users/api.ts
const fetchUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get<User[]>('api/v1/users');
  return data;
};

export const useGetUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });
};
```

### Adding Store Slices

```typescript
// src/store/global/slices/settingsSlice.ts
export type SettingsSlice = {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
};

export const createSettingsSlice: StateCreator<GlobalStore, ...> = (set) => ({
  theme: 'light',
  setTheme: (theme) => set({ theme }, false, 'setTheme'),
});
```

### Adding Sidebar Links

```typescript
// src/components/SidebarNavigation.tsx
<SidebarHeader title={t('navigation.pages')} collapsed={collapsed} />
<SidebarLink href="/" title="Home" icon={ICONS.HOUSE_DOOR} collapsed={collapsed} />
<SidebarLink href="/users" title="Users" icon={ICONS.PEOPLE} collapsed={collapsed} />
```

## Environment Variables

See `.env.example` for the full template.

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API base URL |
| `VITE_REGION` | Yes | AWS region |
| `VITE_USER_POOL_ID` | Yes | Cognito User Pool ID |
| `VITE_CLIENT_ID` | Yes | Cognito App Client ID |
| `VITE_COGNITO_DOMAIN` | Yes | Cognito Hosted UI domain |
| `VITE_IDENTITY_POOL_ID` | Yes | Cognito Identity Pool ID |
| `VITE_DATA_BUCKET` | Yes | S3 bucket name |
| `VITE_MEMBER_URL` | No | Redirect URL for member-role users |

## Dependencies

### External Packages

| Package | Version | Purpose |
|---------|---------|---------|
| `@alden-scientific/auth` | `^0.0.2` | Cognito OAuth2 + S3 operations + API client |
| `@alden-scientific/ui` | `^0.0.1` | Shared component library |

Installed from [GitHub Packages](https://github.com/orgs/alden-scientific/packages). Requires `NPM_TOKEN` exported in `~/.zshrc` for local development ([generate PAT](https://github.com/settings/tokens) with `read:packages` scope). In CI, `GITHUB_TOKEN` provides authentication automatically.

### Components from @alden-scientific/ui

`AppHeader`, `Sidebar`, `SidebarLink`, `SidebarHeader`, `SidebarMemberLink`, `SidebarSeparator`, `BrandButton`, `SpinnerScreen`, `ErrorFallback`, `DataLoadErrorScreen`, `NotFoundPage`, `ErrorBoundaryPage`

## Project Structure

```
src/
├── main.tsx                    # Entry point (StrictMode + createRoot)
├── App.tsx                     # Root component (provider stack)
├── index.css                   # Tailwind + Bootstrap Icons + @alden-scientific/ui styles
├── authClient.ts               # Auth client wrapper
├── vite-env.d.ts               # Vite + env variable type declarations
│
├── layouts/
│   ├── AppShellLayout.tsx      # Sidebar + AppHeader + Outlet
│   ├── AuthGateLayout.tsx      # Auth guard + error handling
│   └── ErrorBoundaryLayout.tsx # React Error Boundary
│
├── navigation/
│   └── router.tsx              # Route tree (add routes here)
│
├── helpers/
│   └── routes.ts               # Route path constants
│
├── providers/
│   └── AuthProvider/
│       ├── AuthProvider.tsx
│       ├── context.ts
│       └── useAuth.ts
│
├── services/
│   ├── apiClient.ts            # Singleton API client
│   ├── queryKeys.ts            # TanStack Query key factory
│   └── users/
│       ├── api.ts              # fetchMe + useGetMe hook
│       └── types.ts            # User interface
│
├── store/
│   ├── sidebarStore.ts
│   └── global/
│       ├── index.ts
│       ├── types.ts
│       └── slices/
│           └── userSlice.ts
│
├── lib/
│   └── queryClient.ts
│
├── i18n/
│   ├── index.ts
│   └── locales/en.ts
│
├── components/
│   └── SidebarNavigation.tsx
│
├── testing/
│   └── setup-tests.ts
│
└── pages/
    └── HomePage.tsx
```

## Relationship to Other Apps

| Aspect | Template | Gateway | Member-UI |
|--------|----------|---------|-----------|
| Purpose | Starter blueprint | Admin dashboard | Member portal |
| Pages | 1 (HomePage) | 6 fixed routes | Dynamic from API |
| State | User + sidebar | + more slices | + observations, charts |
| Services | Users only | Multiple CRUD services | + AI, observations |

Both gateway and member-ui were bootstrapped from this template and follow its architectural patterns.

## Code Quality

- ESLint 10 flat config + TypeScript ESLint + React Hooks
- Prettier with tailwind-css class sorting
- Husky + lint-staged pre-commit hooks (auto-fix + auto-format)
- React Compiler for automatic memoization
- Vitest for unit testing

## TypeScript Conventions

- **Strict mode** with `erasableSyntaxOnly: true` -- no enums, use `as const` objects
- **`verbatimModuleSyntax: true`** -- must use `import type` for type-only imports
- **Path alias**: `@/*` maps to `src/*`
- **Target**: ES2022
