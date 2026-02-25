# Contributing

Thanks for contributing! Here's how to get started.

## Prerequisites

- Node.js 24+
- pnpm 10+
- A [GitHub PAT](https://github.com/settings/tokens) with `read:packages` scope (for `@alden-scientific/*` packages)

## Setup

```bash
git clone <repo-url> && cd <repo>
cp .npmrc.example .npmrc          # add your NPM_TOKEN
cp .env.example .env              # fill in env vars
pnpm install
pnpm dev
```

## Branch Naming

Use prefixes that describe the change type:

- `feat/short-description` -- new features
- `fix/short-description` -- bug fixes
- `chore/short-description` -- tooling, deps, config
- `refactor/short-description` -- code restructuring (no behavior change)

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add user profile page
fix: resolve 401 loop on token refresh
chore: bump @alden-scientific/ui to 0.0.2
```

## Pull Requests

1. Create a branch from `main`
2. Make your changes
3. Run `pnpm lint && pnpm test && pnpm build` locally
4. Open a PR against `main` -- the template will guide you through the checklist
5. Request a review

## Code Style

- TypeScript strict mode (`erasableSyntaxOnly`, `verbatimModuleSyntax`)
- No enums -- use `as const` objects
- Use `import type` for type-only imports
- Tailwind CSS for styling, `cn()` utility for conditional classes
- ESLint + Prettier run automatically on pre-commit via Husky + lint-staged

## Tests

```bash
pnpm test              # watch mode
pnpm test run          # single run (CI)
pnpm vitest run <path> # single file
```
