# Fearless Draft Organizer

A League of Legends draft management tool for pro coaches, built for the
**Cloud9 x JetBrains: Sky's the Limit Hackathon 2026 — Category 2 (LoL): Macro
Scouting & Draft Management System** (blueprint: *Modular Draft Organizer
supporting Fearless Draft rules*).

Hackathon: https://cloud9.devpost.com/ · Prize: $6,000 (Best of Category 2) ·
Submission deadline: **Jan 12, 2027, 11:00 PT = Jan 13, 2027, 02:00 VN time**.

## What it does

- **Full best-of series drafts in official pro order** — 6 bans, 6 picks, 4 bans,
  4 picks (20 steps), with the app always showing whose turn it is.
- **Fearless Draft enforced** — champions picked in an earlier game of the series
  are locked out for both teams in later games (bans don't carry over, only
  picks lock). The available pool visibly shrinks each game.
- **Series summary** — every game's draft, score, winner, and the most-contested
  champions across the series.
- **Pro meta hints (GRID)** — pick-rate / win-rate from official GRID pro-play data
  (LCK, LEC, LTA, LCS 2025–2026) shown on champions in the picker. See
  `src/data/gridStats.ts` (aggregates only — see Data note below).
- **No backend, no account** — series are stored in the browser (localStorage).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Stack

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4. No database,
no API keys.

## Data note (important — GRID license)

- Champion roster, roles and art: Riot Games **Data Dragon** (public CDN, patch
  16.24.1) — see `src/data/champions.ts`.
- Pro-play aggregates: computed from the official GRID starter repo
  (`cloud9esports/stl-hackathon-2026-grid-starter`, cloned as a **sibling**
  directory, never inside this repo). Only **aggregate** pick/win-rate numbers
  may be committed — the starter repo's README/AGENTS.md explicitly allow that.
  Raw `.zst` / `.jsonl` files, `meta/` copies and derived datasets must **never**
  be committed; `.gitignore` blocks them.
- Status (Dec 11, 2026): aggregates **computed** — 1,697 valid LoL pro games,
  154 champions with pick/win rates, plus a Cloud9 Kia slice (142 games, 94
  champions). Script: `scripts/compute-grid-stats.py`; per-champion counts
  cross-checked exactly against the starter repo's `meta/characters.csv`.
  Repository: https://github.com/orqevian/cloud9-draft-organizer

## Tooling (JetBrains requirement)

See `PLAN.md` § Tooling for the honest, current status: this prototype was
scaffolded and written with Muse (AI coding agent); JetBrains evidence
(`.idea/` / `.junie` / JetBrains Air) is added when the WebStorm/Junie trial
codes from registration are used. Nothing here claims JetBrains use that hasn't
happened.

## Docs

- `PLAN.md` — rules summary, submission checklist, remaining work.
- `METHODOLOGY.md` — approach write-up (basis for the Devpost methodology field).
- `LICENSE` — MIT.
