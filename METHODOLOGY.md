# Methodology — Fearless Draft Organizer

(Short write-up for the Devpost "Methodology" field; also the basis of the demo
video script.)

## The problem

Before every match, a League of Legends coach juggles three things in
spreadsheets and chat messages: the opponent's champion pool, the pick/ban
order, and — since Fearless Draft became the pro standard — which champions are
already gone because they were picked in an earlier game of the series. One
missed lock means an illegal draft plan, a wasted ban, or a lost preparation
hour. Existing tools are either generic draft simulators (no series memory) or
raw data dumps (no draft workflow).

## Our approach

**One object = one series.** A series holds both teams, the format (Bo3/Bo5)
and every game's draft. The draft engine is a pure function over a fixed
20-step pro sequence (6 bans → 6 picks → 4 bans → 4 picks); the UI only ever
offers the legal next action.

**Fearless as a first-class rule, not a note.** After each game, every picked
champion is added to a series-level lock set. The picker greys those champions
out with a LOCKED badge and the header shows the shrinking pool
("X / 173 champions available"). Bans never lock — matching the actual rule.

**Data where it helps, invisible where it doesn't.** Two public sources:

1. **Riot Data Dragon** (patch 16.24.1) for the champion roster, roles and
   portraits — free, keyless, always in sync with the live game.
2. **Official GRID starter data** for pro-play tendencies: pick counts and win
   rates per champion are aggregated from `meta/rosters.csv` + `meta/games.csv`
   (745 LoL series, LCK/LEC/LTA/LCS, 2025–2026) and shown as small hints on each
   champion tile. Only aggregates are stored in the repo; raw GRID files are
   never committed, per the starter repo's license.

**Zero infrastructure.** The prototype is a static-friendly Next.js app with
localStorage persistence — a coach can open it on a laptop at the venue with no
account, no server and no setup. That is a deliberate trade-off for the
hackathon prototype; a shared backend (multi-user series, cloud sync) is listed
as future work in `PLAN.md`.

## How it solves the category's problem

- **Draft organization:** the whole series draft lives in one place, in pro
  order, with undo/reset and per-game winners.
- **Fearless Draft readiness:** locks are automatic and visible; by Game 5 of a
  Bo5 up to 40 champions can be out of the pool and the coach sees exactly which.
- **Draft-tendency analysis (seeded):** GRID aggregates answer "what do the pros
  actually pick, and does it win?" at the moment of banning — the first step
  toward the category's "how to win" insights (opponent-specific tendencies and
  live win-rate impact are the next iteration).
- **Coach-friendly:** one screen per game, plain language, no jargon, works on
  any laptop.

## What we deliberately did not do

- No fake "AI win prediction" — win-rate hints are real aggregates, labelled as
  such, with sample sizes visible in the data file.
- No GRID raw data in the repo, no champion art copied locally (hot-linked from
  Data Dragon with attribution), no Riot trademarks beyond champion names used
  for identification.
