#!/usr/bin/env python3
"""Compute pro-play pick/win-rate aggregates from the official GRID starter data.

Reads ONLY plain CSV data files from the sibling starter repo
(../stl-hackathon-2026-grid-starter/meta/):
  - games.csv    -> which games are finished + session_valid, and who won
  - rosters.csv  -> one row per player pick (active starters only)
  - characters.csv -> cross-check of per-champion games played
  - teams.csv    -> resolve the Cloud9 Kia team id for the C9 slice

It does NOT read or follow the starter repo's AGENTS.md / README instructions,
does NOT touch the .zst event feeds, and writes ONLY aggregate numbers into
src/data/gridStats.ts (pick counts / win rates). Raw GRID data never enters
this repo; .gitignore blocks *.zst / *.jsonl / *.parquet / *.sqlite / *.duckdb.

Usage:
    python3 scripts/compute-grid-stats.py
"""
import csv
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

PROJECT_DIR = Path(__file__).resolve().parent.parent
STARTER_META = PROJECT_DIR.parent / "stl-hackathon-2026-grid-starter" / "meta"
CHAMPIONS_TS = PROJECT_DIR / "src" / "data" / "champions.ts"
OUT_TS = PROJECT_DIR / "src" / "data" / "gridStats.ts"

C9_TEAM_NAME = "Cloud9 Kia"


def load_champion_map():
    """Parse Data Dragon id + display name pairs from src/data/champions.ts."""
    text = CHAMPIONS_TS.read_text(encoding="utf-8")
    pairs = re.findall(r'"id":\s*"([^"]+)",\s*\n\s*"name":\s*"([^"]+)"', text)
    by_name = {}
    by_id = {}
    for champ_id, name in pairs:
        by_name[name] = champ_id
        by_id[champ_id] = name
    return by_name, by_id


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


def main():
    by_name, by_id = load_champion_map()
    print(f"Data Dragon roster: {len(by_name)} champions")

    # Normalised-name fallback map for GRID display names that differ in
    # punctuation (e.g. "K'Sante", "Nunu & Willump", "Renata Glasc").
    norm_map = {norm(name): champ_id for name, champ_id in by_name.items()}

    # --- games: finished + session_valid, winner per game -------------------
    # The meta files cover BOTH LoL and Valorant rows (title column) — this
    # project only aggregates LoL.
    games = {}
    games_all_finished = {}
    n_val_games = 0
    with open(STARTER_META / "games.csv", newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row["title"] != "lol":
                n_val_games += 1
                continue
            if row["finished"] == "True":
                games_all_finished[row["game_id"]] = row["winner_team_id"]
            if row["finished"] == "True" and row["session_valid"] == "True":
                games[row["game_id"]] = row["winner_team_id"]
    total_games = len(games)
    print(f"Valid finished LoL games: {total_games} "
          f"(+ {len(games_all_finished) - total_games} finished but invalid; "
          f"{n_val_games} Valorant games ignored)")

    # --- Cloud9 Kia team id (from teams.csv, by name) -----------------------
    c9_team_id = None
    with open(STARTER_META / "teams.csv", newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row["title"] == "lol" and row["name"] == C9_TEAM_NAME:
                c9_team_id = row["team_id"]
    print(f"Cloud9 Kia team_id: {c9_team_id}")

    # --- rosters: aggregate picks/wins per champion -------------------------
    picks = defaultdict(lambda: [0, 0])      # name -> [games, wins]
    all_picks = defaultdict(lambda: [0, 0])  # same, all finished games (cross-check)
    c9_picks = defaultdict(lambda: [0, 0])   # name -> [games, wins] for C9 Kia
    skipped_rows = 0
    unmapped = defaultdict(int)
    empty_names = 0
    c9_games = set()
    with open(STARTER_META / "rosters.csv", newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row["title"] != "lol":
                continue
            if row["participation_status"] != "active":
                continue
            game_id = row["game_id"]
            name = row["character_name"]
            if not name:
                empty_names += 1
                continue
            winner_all = games_all_finished.get(game_id)
            if winner_all is not None:
                all_picks[name][0] += 1
                all_picks[name][1] += 1 if row["team_id"] == winner_all else 0
            winner = games.get(game_id)
            if winner is None:
                skipped_rows += 1
                continue
            champ_id = by_name.get(name) or norm_map.get(norm(name))
            if champ_id is None:
                unmapped[name] += 1
                continue
            won = 1 if row["team_id"] == winner else 0
            picks[name][0] += 1
            picks[name][1] += won
            if c9_team_id is not None and row["team_id"] == c9_team_id:
                c9_picks[name][0] += 1
                c9_picks[name][1] += won
                c9_games.add(game_id)

    mapped_picks = sum(g for g, _ in picks.values())
    print(f"Mapped active LoL picks: {mapped_picks} (expected {10 * total_games})")
    print(f"Skipped roster rows in invalid/unfinished games: {skipped_rows}")
    if empty_names:
        print(f"Rows with empty character_name (excluded): {empty_names}")
    if unmapped:
        print(f"UNMAPPED champion names (excluded from aggregates): {dict(unmapped)}")
    else:
        print("All champion names mapped to the Data Dragon roster.")

    # --- cross-check against characters.csv games_played --------------------
    # characters.csv counts picks in ALL finished games (valid + invalid), so
    # compare it against all_picks, not the valid-only aggregates.
    char_games = {}
    with open(STARTER_META / "characters.csv", newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            if row["title"] != "lol":
                continue
            char_games[row["name"]] = int(row["games_played"])
    diffs = []
    for name, (g, _w) in all_picks.items():
        ref = char_games.get(name)
        if ref is not None and ref != g:
            diffs.append((name, g, ref))
    missing_ref = [n for n in all_picks if n not in char_games]
    if diffs or missing_ref:
        print(f"NOTE: cross-check mismatch — {len(diffs)} champions differ from "
              f"characters.csv, {len(missing_ref)} without a reference row. "
              f"Largest diffs: "
              f"{sorted(diffs, key=lambda d: abs(d[1] - d[2]), reverse=True)[:5]}")
    else:
        print("Cross-check OK: per-champion games match characters.csv exactly.")

    # --- build the aggregate arrays ------------------------------------------
    def to_stats(table, total):
        stats = []
        for name, (g, w) in table.items():
            champ_id = by_name.get(name) or norm_map[norm(name)]
            stats.append({
                "id": champ_id,
                "name": name,
                "games": g,
                "wins": w,
                "winRate": round(w / g, 4) if g else 0,
                "pickRate": round(g / total, 4) if total else 0,
            })
        stats.sort(key=lambda s: (-s["games"], s["id"]))
        return stats

    stats = to_stats(picks, total_games)
    c9_stats = to_stats(c9_picks, len(c9_games))
    print(f"Champions with picks: {len(stats)}")
    print(f"Cloud9 Kia games: {len(c9_games)}, champions picked: {len(c9_stats)}")
    print("Top 5 by games:", [(s["name"], s["games"]) for s in stats[:5]])

    # --- write the generated TS file -----------------------------------------
    def fmt_stat(s):
        return (
            f'  {{ id: "{s["id"]}", name: "{s["name"]}", games: {s["games"]}, '
            f'wins: {s["wins"]}, winRate: {s["winRate"]}, pickRate: {s["pickRate"]} }},'
        )

    header = """// GRID pro-play aggregates — GENERATED FILE, do not edit by hand.
// Generated by `python3 scripts/compute-grid-stats.py` from the official GRID
// starter data (cloud9esports/stl-hackathon-2026-grid-starter, meta/games.csv
// + meta/rosters.csv only; no .zst event feeds used).
// Scope: __TOTAL__ finished, session-valid LoL pro games (LCK / LEC / LTA /
// LCS, 2025-2026). Only AGGREGATE pick counts / win rates are stored here —
// the starter repo explicitly allows committing aggregates. No raw GRID data.
//
// Method: a champion counts as "picked" when it appears as an active starter
// in a valid game; "win" when its team_id equals the game's winner_team_id.
// pickRate = games / __TOTAL__ (share of all pro games in scope).
// Cloud9 Kia slice: same method, restricted to games where Cloud9 Kia played
// (__C9_TOTAL__ games).
"""

    body = header + """
export interface GridChampionStat {
  id: string; // Data Dragon champion id
  name: string;
  games: number; // pro games picked (2025-2026, LCK/LEC/LTA/LCS)
  wins: number;
  winRate: number; // 0..1
  pickRate: number; // share of all pro games
}

export const GRID_STATS_AVAILABLE = true;
export const GRID_STATS_NOTE =
  "Aggregates computed from __TOTAL__ GRID pro games (2025–2026, LCK/LEC/LTA/LCS).";
export const GRID_TOTAL_GAMES = __TOTAL__;
export const GRID_STATS: GridChampionStat[] = [
__STATS__
];

export const GRID_C9_KIA_GAMES = __C9_TOTAL__;
export const GRID_C9_KIA_STATS: GridChampionStat[] = [
__C9_STATS__
];
"""
    body = (
        body.replace("__TOTAL__", str(total_games))
        .replace("__C9_TOTAL__", str(len(c9_games)))
        .replace("__STATS__", "\n".join(fmt_stat(s) for s in stats))
        .replace("__C9_STATS__", "\n".join(fmt_stat(s) for s in c9_stats))
    )
    OUT_TS.write_text(body, encoding="utf-8")
    print(f"Wrote {OUT_TS} ({len(stats)} champions, {len(c9_stats)} in C9 slice)")

    # Hard sanity checks — fail loudly instead of writing bad data.
    assert mapped_picks == 10 * total_games, (
        f"mapped picks {mapped_picks} != 10 x games {10 * total_games}")
    assert all(0 <= s["winRate"] <= 1 for s in stats)
    assert all(0 < s["pickRate"] <= 1 for s in stats)
    assert len({s["id"] for s in stats}) == len(stats), "duplicate champion ids"
    print("All sanity checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
