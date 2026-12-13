# Adaptive practice (React + TypeScript + Vite)

A small Grade 1 addition practice screen. Sample content only, not affiliated with any company.

Live: https://mehmoodzafar.github.io/adaptive-practice-react/

## What is in it
- `src/engine.ts`: the adaptive rule as pure TypeScript (no React). 2 right first time moves up a level, 2 misses in a row moves down, a wrong answer brings the pictures back. Seeded random, so tests are repeatable and the rule can move to the backend unchanged.
- `src/engine.test.ts`, `src/App.test.tsx`: Vitest + Testing Library.
- `.github/workflows/ci.yml`: every pull request runs typecheck, tests and build. Merges to `main` deploy to GitHub Pages only if all pass.

## How I work on a shared repo
- One branch per task (`feat/...`, `fix/...`), small pull requests, one topic each.
- Each PR says what changed, why, and how it was tested. CI must be green before merge.
- Logic lives in plain TypeScript with tests, so a teammate (or Codex) can change the UI without breaking the rules.

## Run
```
npm ci
npm run dev       # local
npm test          # tests
npm run build     # typecheck + production build
```
