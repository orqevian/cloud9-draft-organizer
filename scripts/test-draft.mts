import { DRAFT_STEPS, newSeries, newGame, currentStep, isDraftComplete, fearlessLocked, championStatus, seriesWinner, canStartNextGame, seriesScore } from "../src/lib/draft.ts";

const assert = (c: boolean, m: string) => { if (!c) { console.error("FAIL:", m); process.exit(1); } else console.log("ok:", m); };

// 1. Draft has 20 steps, 10 bans + 10 picks, starts with blue ban
assert(DRAFT_STEPS.length === 20, "20 draft steps");
assert(DRAFT_STEPS.filter(s => s.kind === "ban").length === 10, "10 bans");
assert(DRAFT_STEPS.filter(s => s.kind === "pick").length === 10, "10 picks");
assert(DRAFT_STEPS[0].kind === "ban" && DRAFT_STEPS[0].side === "blue", "step 1 = blue ban");
assert(DRAFT_STEPS[6].kind === "pick" && DRAFT_STEPS[6].side === "blue", "step 7 = blue pick B1");
assert(DRAFT_STEPS[19].kind === "pick" && DRAFT_STEPS[19].side === "red", "step 20 = red pick R5");

// 2. Simulate a full game 1 draft
const s = newSeries("Cloud9 Kia", "T1", 5);
const g1 = s.games[0];
const pool = ["Aatrox","Ahri","Akali","Alistar","Amumu","Anivia","Annie","Aphelios","Ashe","AurelionSol","Azir","Bard","Belveth","Blitzcrank","Brand","Braum","Briar","Caitlyn","Camille","Cassiopeia"];
for (const champ of pool) {
  const step = currentStep(g1)!;
  if (step.kind === "ban") (step.side === "blue" ? g1.bansBlue : g1.bansRed).push(champ);
  else (step.side === "blue" ? g1.picksBlue : g1.picksRed).push(champ);
  g1.stepIndex++;
}
assert(isDraftComplete(g1), "game 1 draft completes after 20 steps");
assert(g1.picksBlue.length === 5 && g1.picksRed.length === 5, "5 picks per side");
assert(g1.bansBlue.length === 5 && g1.bansRed.length === 5, "5 bans per side");
g1.winner = "blue";

// 3. Fearless: game 2 locks all 10 game-1 picks, bans do NOT lock
assert(canStartNextGame(s) === true, "can start game 2 after completed game with winner");
const g2 = newGame(2); s.games.push(g2);
const locked = fearlessLocked(s, 2);
assert(locked.length === 10, "10 champions Fearless-locked in game 2");
assert(locked.includes("AurelionSol"), "a picked champ is locked");
assert(!locked.includes("Aatrox") || g1.picksBlue.includes("Aatrox") || g1.picksRed.includes("Aatrox"), "ban-only champ not locked unless picked");
assert(championStatus(s, g2, "AurelionSol") === "fearless-locked", "picked champ shows fearless-locked");
assert(championStatus(s, g2, "Zed") === "available", "unpicked champ available");
assert(championStatus(s, g1, "Aatrox") === "banned" || championStatus(s, g1, "Aatrox") === "picked", "game-1 champ resolved in its own game");

// 4. Series scoring: need 3 wins in Bo5
assert(seriesScore(s).blue === 1, "score 1-0 after game 1");
assert(seriesWinner(s) === null, "no series winner at 1-0");
g2.winner = "blue"; const g3 = newGame(3); s.games.push(g3); g3.winner = "blue";
assert(seriesWinner(s) === "blue", "blue wins series at 3-0");
assert(canStartNextGame(s) === false, "cannot start next game after series decided");
console.log("ALL DRAFT LOGIC TESTS PASSED");
