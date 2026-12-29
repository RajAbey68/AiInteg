# AGENTS.md — Open Agent Harness

Repo: `RajAbey68/AiInteg`

This file is the shared contract for agents working in this repository.

## Stack

- React 19, Vite 6, TypeScript, Tailwind CSS 4
- Lint: Biome
- Unit tests: Vitest with coverage
- End-to-end tests: Playwright
- Backend: Supabase (lead-intake edge function)
- Node: `.nvmrc` pins 22
- CI: `.github/workflows/ci.yml`

## Commands

Run from the repository root after `npm ci`.

### Tests

```bash
npm test
npm run test:e2e
```

`npm test` runs `vitest run --coverage`.
`npm run test:e2e` runs `playwright test`. CI installs browsers with `npx playwright install --with-deps chromium firefox webkit` and builds with `npm run build` first.

### Lint

```bash
npm run lint
npm run typecheck
```

`npm run lint` runs `biome check .`.
`npm run typecheck` runs `tsc --noEmit`.

### Build

```bash
npm run build
```

This runs `tsc --noEmit && vite build`.

## Rules

1. PR-only. Do not push to `main`. Open a pull request for every change. Do not merge without explicit approval.
2. No secrets. Never print, echo, log, or commit a secret, token, password, or API key. Use environment variables.
3. TDD. Write the failing test first, then implement the change that makes it pass. Coverage threshold is 80%.
4. Two-fail stop. After two failed fix rounds, stop and report the failure.
