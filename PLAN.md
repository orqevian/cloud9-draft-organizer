# PLAN — Fearless Draft Organizer (Cloud9 x JetBrains Hackathon 2026)

**Category 2 (LoL): Macro Scouting & Draft Management System** — blueprint:
*Modular Draft Organizer supporting Fearless Draft rules.*
Hackathon page: https://cloud9.devpost.com/
Submission specifics: https://cloud9.devpost.com/details/submission-specifics
Official rules: https://cloud9.devpost.com/rules

## 1. Rules — verified from the official pages (checked 11/12/2026)

| Item | Fact |
|---|---|
| Prize pool | $25,000 total. Best of Category 2: **$6,000 cash** + $100 C9 store card + JetBrains All Products Pack (1 yr) + GRID Premium (1 yr) + GDC ticket + GDC trip. Runner-up Cat 2: $2,000 cash + same non-cash items. Bonus "Best AI-Powered Workflow Story": $1,000. |
| Deadline | **Jan 12, 2027, 11:00 PT = Jan 13, 2027, 02:00 VN time.** Registration + submission period: Nov 17, 2026 – Jan 12, 2027. Judging Jan 27 – Feb 3, 2027. Winners ~Feb 8, 2027. |
| Eligibility | 18+ (age of majority where resident); individuals, teams, orgs. **Excluded countries: Brazil, Quebec, Russia, Crimea, Cuba, Iran, North Korea + US-sanctioned countries. Vietnam is NOT excluded.** Excluded: employees/agents of Cloud9, Devpost, JetBrains, GRID + their families. Solo entry allowed. |
| Cost | Free to enter. Registration gives 1 All Products Pack code + 1 AI Ultimate code (while supplies last; student licences not valid for the AI unlock). |
| JetBrains requirement | Project **must** be built using ≥1 JetBrains tool: IDE (IntelliJ/PyCharm/WebStorm/Rider/DataGrip), JetBrains Air, or AI Coding Agent Junie. Other editors may be used alongside. Repo should include `.idea` / `.junie` / `.air` as supporting evidence. |
| Project freshness | New project, OR existing project **significantly updated after Nov 17, 2026** (new features / redesign / new data — bug fixes/docs don't count). This project is new (started Dec 11, 2026). ✅ |
| GRID data | **Optional** for every category. Starter repo: https://github.com/cloud9esports/stl-hackathon-2026-grid-starter (745 LoL series + 857 VAL series, 2025–2026). License: hackathon-only, no redistribution, no commercial use. **Never commit raw data** (`.zst`, `.jsonl`, `meta/` copies, derived datasets containing the data). Aggregate results (charts, stats) ARE allowed to commit. |
| Submission must include | 1) Public repo URL (GitHub/GitLab/Bitbucket) **with LICENSE file**; 2) Working demo link (website); 3) Text description (features + which JetBrains tools + what each did); 4) **Methodology write-up**; 5) **Demo video <3 min, public on YouTube**; 6) Category choice. Bonus prize (optional): URL to a case study / post / video about the JetBrains+AI workflow. |
| Judging criteria | Technological Implementation · Design · Potential Impact · Quality of the Idea · Presentation (video must show the project working end-to-end). |

## 2. What this project is

**Fearless Draft Organizer** — web app for LoL coaches running a best-of series:

- Create a series (Blue vs Red, Bo3/Bo5) → draft each game in official pro
  order (6 bans, 6 picks, 4 bans, 4 picks = 20 steps).
- **Fearless Draft enforced:** champions picked in earlier games are locked for
  both teams in later games (bans don't carry over). Pool counter shows
  "X / 173 available".
- Champion picker: 173 champions (Data Dragon patch 16.24.1), search + role
  filter, portraits, LOCKED/PICKED/BANNED badges.
- Series summary: per-game drafts, score, winner, most-contested champions.
- Pro-meta page (`/meta`): GRID aggregate pick/win rates (when computed).
- State in localStorage; no backend, no account.

## 3. Tooling — honest status (do NOT misrepresent this)

- **Current (Dec 11, 2026): code written with Muse (AI coding agent). No
  JetBrains tool has been used on this project yet.**
- This does **NOT** satisfy the JetBrains requirement on its own. Before
  submission, the project must be opened/worked on in a JetBrains IDE
  (WebStorm is the natural fit for Next.js) and/or with JetBrains Air / Junie,
  using the trial codes from hackathon registration, and the `.idea/` folder
  committed as evidence.
- The Devpost text description must describe truthfully which JetBrains tools
  were used and what each one did — write it only after that work happens.
- Bonus prize ("Best AI-Powered Workflow Story", $1,000) is a natural fit: this
  project was built with an AI coding agent; the case study can document the
  Muse → JetBrains Air/Junie workflow once it exists.

## 4. GRID data — status

- ✅ Starter repo cloned as a **sibling** dir (NOT inside this repo):
  `~/workspace/hackathon-builds/stl-hackathon-2026-grid-starter/` (716 MB,
  sparse checkout `lol` + `meta`).
- ✅ Verified by plain read: `lol/series.csv` = 745 series (LCK Cup 2025 onwards);
  `meta/` = characters/games/players/rosters/teams/tournaments.csv.
- ✅ Roster source chosen: **Riot Data Dragon** (public, patch 16.24.1, 173
  champions) — already in `src/data/champions.ts`. No GRID data needed for the
  roster, which keeps licensing simple.
- ✅ **Aggregates computed 11/12/2026** (`src/data/gridStats.ts`, generated by
  `scripts/compute-grid-stats.py`): **1,697 finished, session-valid LoL pro
  games** (LCK/LEC/LTA/LCS, 2025–2026) → pick counts + win rates for **154
  champions**, plus a **Cloud9 Kia slice** (142 games, 94 champions). Method:
  active-starter rows in `meta/rosters.csv` joined to `meta/games.csv` on
  `game_id`; win = row team is `winner_team_id`. Only LoL rows used (the meta
  files also contain 2,081 Valorant games, ignored by `title`). Cross-checks:
  mapped picks = 16,970 = exactly 10 × 1,697 games; per-champion games match
  `meta/characters.csv` exactly. **Approval:** Nguyen said "e cứ làm đi"
  11/12/2026, lifting the earlier block. Safety kept: only plain CSV data
  files were read — the starter repo's `AGENTS.md` was never read or followed,
  the `.zst` event feeds were never touched, and `git ls-files` confirms no
  raw GRID file (`.zst`/`.jsonl`) is in this repo.
- `.gitignore` already blocks `stl-hackathon-2026-grid-starter/`, `*.zst`,
  `*.jsonl`, `*.parquet`, `*.sqlite`, `*.duckdb`.

## 5. Submission checklist (before Jan 13, 2027, 02:00 VN)

- [x] Scaffold + working prototype (this repo, local only)
- [x] README, LICENSE (MIT), METHODOLOGY.md
- [x] GRID aggregates computed + `gridStats.ts` filled (11/12/2026, see §4)
- [ ] **JetBrains evidence:** open project in WebStorm (trial code from
      registration), do real work there (or JetBrains Air / Junie), commit
      `.idea/` (and `.junie`/`.air` if used)
- [x] **Pushed to public GitHub repo** https://github.com/orqevian/cloud9-draft-organizer
      (11/12/2026, account `orqevian` per Nguyen's rule for commit/interaction
      work). Verify LICENSE is detected by GitHub (About section).
- [ ] **Deploy demo** (Vercel — free, same flow as huynp.dev) and confirm the
      public URL works cold (no login).
- [ ] **Demo video <3 min, public on YouTube:** full flow — create Bo5 series →
      draft Game 1 → set winner → Game 2 shows Fearless locks → series summary.
      Script outline in METHODOLOGY.md. **Note: Nguyen can't do voiceover — record
      the screen with on-screen text (+ AI narration if needed), same approach as
      the Twilio video; he only presses screen-record.**
- [ ] Devpost submission text: features + JetBrains tools used (truthful, after
      § JetBrains step) + methodology (from METHODOLOGY.md) + category = Cat 2.
- [ ] (Optional, +$1,000) Bonus prize: AI workflow case study
      (`AI_SHOWCASE.md` in repo or a Dev.to/Medium/LinkedIn post) — document
      Muse → JetBrains workflow honestly.
- [ ] **Registration on Devpost is handled separately** (not this repo's job).
      Confirm Nguyen is registered + has received the JetBrains trial codes
      (email, within 5 business days of registering).

## 6. Remaining work / ideas (only if time allows)

- Opponent-specific tendencies: filter GRID aggregates by opponent team
  (rosters.csv has team names) — "Opponent X picks Sejuani 70% in Game 1".
- Live draft win-rate hint during the draft (simple heuristic from GRID win
  rates of picked champions; label it as an estimate, never as AI prediction).
- Ban-rate aggregates (needs parsing draft events from `.zst` feeds — heavy;
  only if GRID step is approved and time remains).
- Shareable series link / export series as JSON or printable draft sheet.
- Mobile layout polish (draft board is usable but dense on small screens).
- Multi-user/cloud sync (out of scope for the prototype; would need a backend).

## 7. Boundaries (standing)

- No accounts created (Devpost/Kaggle/JetBrains/GRID), no money spent, no
  bank/PayPal details, no hackathon registration from this repo's side.
- No JetBrains use claimed before it happens. No GRID raw data committed, ever.
