# AGENTS.md — Open Agent Harness contract

Repo: `RajAbey68/AiInteg`
Ticket: CAT-171 / C6F-81

This file is the shared contract for every agent that works in this repo.

## Stack

- React 19, Vite 6, TypeScript, Tailwind CSS 4
- Lint: Biome
- Unit tests: Vitest with coverage
- End-to-end tests: Playwright
- Backend: Supabase
- Node: `.nvmrc` pins 22
- CI: `.github/workflows/ci.yml`

## Commands

Run these from the repository root after `npm ci`.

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

1. PR-only. Do not push to `main`. Open a pull request for every change. Do not merge without Raj's explicit approval.
2. No secrets. Never print, echo, log, or commit a secret, token, password, or API key. Use environment variables for `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. TDD. Write the named failing test first, then implement the change that makes it pass. Coverage threshold is 80%.
4. Two-fail stop. After two failed fix rounds, stop and report the failure. Do not keep retrying.
