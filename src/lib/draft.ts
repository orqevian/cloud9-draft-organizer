// Fearless Draft Organizer — core draft logic (Category 2, Cloud9 x JetBrains hackathon).
// Standard LoL pro draft order (10 bans / 10 picks) + Fearless Draft rule:
// champions PICKED in an earlier game of the same series cannot be picked again
// in later games (by either team). Bans do NOT carry over.

export type Side = "blue" | "red";

export interface DraftStep {
  kind: "ban" | "pick";
  side: Side;
  label: string; // e.g. "B1", "R2"
}

export const DRAFT_STEPS: DraftStep[] = [
  { kind: "ban", side: "blue", label: "B1" },
  { kind: "ban", side: "red", label: "R1" },
  { kind: "ban", side: "blue", label: "B2" },
  { kind: "ban", side: "red", label: "R2" },
  { kind: "ban", side: "blue", label: "B3" },
  { kind: "ban", side: "red", label: "R3" },
  { kind: "pick", side: "blue", label: "B1" },
  { kind: "pick", side: "red", label: "R1" },
  { kind: "pick", side: "red", label: "R2" },
  { kind: "pick", side: "blue", label: "B2" },
  { kind: "pick", side: "blue", label: "B3" },
  { kind: "pick", side: "red", label: "R3" },
  { kind: "ban", side: "red", label: "R4" },
  { kind: "ban", side: "blue", label: "B4" },
  { kind: "ban", side: "red", label: "R5" },
  { kind: "ban", side: "blue", label: "B5" },
  { kind: "pick", side: "red", label: "R4" },
  { kind: "pick", side: "blue", label: "B4" },
  { kind: "pick", side: "blue", label: "B5" },
  { kind: "pick", side: "red", label: "R5" },
];

export interface GameDraft {
  number: number;
  bansBlue: string[];
  bansRed: string[];
  picksBlue: string[];
  picksRed: string[];
  stepIndex: number; // next step to play (0..20)
  winner: Side | null;
  notes: string;
}

export interface Series {
  id: string;
  name: string;
  blueTeam: string;
  redTeam: string;
  bestOf: 3 | 5;
  games: GameDraft[];
  createdAt: string;
}

export function newGame(number: number): GameDraft {
  return {
    number,
    bansBlue: [],
    bansRed: [],
    picksBlue: [],
    picksRed: [],
    stepIndex: 0,
    winner: null,
    notes: "",
  };
}

export function newSeries(blueTeam: string, redTeam: string, bestOf: 3 | 5): Series {
  return {
    id: `s-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: `${blueTeam} vs ${redTeam}`,
    blueTeam,
    redTeam,
    bestOf,
    games: [newGame(1)],
    createdAt: new Date().toISOString(),
  };
}

export function isDraftComplete(game: GameDraft): boolean {
  return game.stepIndex >= DRAFT_STEPS.length;
}

export function currentStep(game: GameDraft): DraftStep | null {
  return game.stepIndex < DRAFT_STEPS.length ? DRAFT_STEPS[game.stepIndex] : null;
}

/** Champions picked in earlier games of the series (Fearless-locked for this game). */
export function fearlessLocked(series: Series, gameNumber: number): string[] {
  const locked: string[] = [];
  for (const g of series.games) {
    if (g.number >= gameNumber) continue;
    locked.push(...g.picksBlue, ...g.picksRed);
  }
  return [...new Set(locked)];
}

/** Is a champion selectable right now in this game? */
export function championStatus(
  series: Series,
  game: GameDraft,
  championId: string,
): "available" | "picked" | "banned" | "fearless-locked" {
  if (game.picksBlue.includes(championId) || game.picksRed.includes(championId)) return "picked";
  if (game.bansBlue.includes(championId) || game.bansRed.includes(championId)) return "banned";
  if (fearlessLocked(series, game.number).includes(championId)) return "fearless-locked";
  return "available";
}

export function seriesScore(series: Series): { blue: number; red: number } {
  let blue = 0;
  let red = 0;
  for (const g of series.games) {
    if (g.winner === "blue") blue++;
    if (g.winner === "red") red++;
  }
  return { blue, red };
}

export function seriesWinner(series: Series): Side | null {
  const need = Math.floor(series.bestOf / 2) + 1;
  const { blue, red } = seriesScore(series);
  if (blue >= need) return "blue";
  if (red >= need) return "red";
  return null;
}

export function nextGameNumber(series: Series): number {
  return series.games.length + 1;
}

export function canStartNextGame(series: Series): boolean {
  if (seriesWinner(series)) return false;
  if (series.games.length >= series.bestOf) return false;
  const last = series.games[series.games.length - 1];
  return isDraftComplete(last) && last.winner !== null;
}

/** Simple comp readout: role tags covered by a team's picks. */
export function compTags(pickIds: string[], tagOf: (id: string) => string[]): string[] {
  const tags = new Set<string>();
  for (const id of pickIds) for (const t of tagOf(id)) tags.add(t);
  return [...tags];
}
