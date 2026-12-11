import { GRID_STATS, GRID_STATS_AVAILABLE, GRID_TOTAL_GAMES, GRID_C9_KIA_STATS, GRID_C9_KIA_GAMES } from "../src/data/gridStats.ts";
import { CHAMPIONS } from "../src/data/champions.ts";

let n = 0;
const assert = (c: boolean, m: string) => { n++; if (!c) { console.error("FAIL:", m); process.exit(1); } else console.log("ok:", m); };
const approx = (a: number, b: number) => Math.abs(a - b) < 0.00011;

const byId = new Map(CHAMPIONS.map(c => [c.id, c.name]));

// 1. Aggregates are present and cover a plausible pro-game sample
assert(GRID_STATS_AVAILABLE === true, "GRID stats available");
assert(GRID_TOTAL_GAMES >= 1000, `total games plausible (${GRID_TOTAL_GAMES})`);
assert(GRID_STATS.length >= 100, `champions covered (${GRID_STATS.length})`);

// 2. Every stat is internally consistent and refers to a real champion
const seen = new Set<string>();
let totalPicks = 0;
for (const s of GRID_STATS) {
  assert(byId.has(s.id), `stat id is a Data Dragon champion (${s.id})`);
  assert(byId.get(s.id) === s.name, `stat name matches roster (${s.id})`);
  assert(!seen.has(s.id), `no duplicate champion (${s.id})`);
  seen.add(s.id);
  assert(s.games >= 1, `games >= 1 (${s.id})`);
  assert(s.wins >= 0 && s.wins <= s.games, `wins in range (${s.id})`);
  assert(s.winRate >= 0 && s.winRate <= 1, `winRate in range (${s.id})`);
  assert(approx(s.winRate, s.wins / s.games), `winRate == wins/games (${s.id})`);
  assert(s.pickRate > 0 && s.pickRate <= 1, `pickRate in range (${s.id})`);
  assert(approx(s.pickRate, s.games / GRID_TOTAL_GAMES), `pickRate == games/total (${s.id})`);
  totalPicks += s.games;
}

// 3. Every valid game contributes exactly 10 active picks
assert(totalPicks === 10 * GRID_TOTAL_GAMES, `sum of picks == 10 x games (${totalPicks})`);

// 4. Stats are sorted by games desc
for (let i = 1; i < GRID_STATS.length; i++) {
  assert(GRID_STATS[i - 1].games >= GRID_STATS[i].games, "stats sorted by games desc");
}

// 5. Cloud9 Kia slice is consistent with the same rules
assert(GRID_C9_KIA_GAMES >= 100, `C9 Kia games plausible (${GRID_C9_KIA_GAMES})`);
assert(GRID_C9_KIA_STATS.length >= 50, `C9 Kia champions covered (${GRID_C9_KIA_STATS.length})`);
let c9Picks = 0;
for (const s of GRID_C9_KIA_STATS) {
  assert(byId.has(s.id), `C9 stat id is a Data Dragon champion (${s.id})`);
  assert(s.games >= 1 && s.wins <= s.games, `C9 wins in range (${s.id})`);
  assert(approx(s.winRate, s.wins / s.games), `C9 winRate == wins/games (${s.id})`);
  assert(approx(s.pickRate, s.games / GRID_C9_KIA_GAMES), `C9 pickRate == games/C9 games (${s.id})`);
  c9Picks += s.games;
}
assert(c9Picks === 5 * GRID_C9_KIA_GAMES, `C9 picks == 5 x C9 games (${c9Picks})`);

console.log(`ALL GRID STATS TESTS PASSED (${n} assertions)`);
