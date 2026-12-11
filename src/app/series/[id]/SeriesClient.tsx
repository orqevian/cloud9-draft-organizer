"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

// Fully client-side page (state lives in localStorage).
import { CHAMPIONS, CHAMPION_MAP, PATCH } from "@/data/champions";
import { GRID_STATS_AVAILABLE, GRID_STATS } from "@/data/gridStats";
import {
  canStartNextGame,
  championStatus,
  compTags,
  currentStep,
  DRAFT_STEPS,
  fearlessLocked,
  isDraftComplete,
  newGame,
  seriesScore,
  seriesWinner,
  type GameDraft,
  type Series,
  type Side,
} from "@/lib/draft";
import { useSeriesStore } from "@/lib/store";

const ROLES = ["All", "Assassin", "Fighter", "Mage", "Marksman", "Support", "Tank"];

const gridStatById = new Map(GRID_STATS.map((s) => [s.id, s]));

function ChampImg({ id, size = 48 }: { id: string; size?: number }) {
  const c = CHAMPION_MAP[id];
  if (!c) return <span className="inline-block rounded bg-zinc-800" style={{ width: size, height: size }} />;
  return (
    // Champion art is served from Riot's public Data Dragon CDN (allowlisted in next.config.ts).
    <Image src={c.img} alt={c.name} width={size} height={size} className="rounded" loading="lazy" />
  );
}

function Slot({ id, label, tone }: { id: string | null; label: string; tone: "blue" | "red" | "ban" }) {
  const border =
    tone === "blue" ? "border-sky-700" : tone === "red" ? "border-rose-700" : "border-zinc-700";
  return (
    <div className={`flex items-center gap-2 rounded-lg border ${border} bg-zinc-950 px-2 py-1.5`}>
      <span className="w-6 shrink-0 text-center text-[10px] font-bold text-zinc-500">{label}</span>
      {id ? (
        <>
          <ChampImg id={id} size={28} />
          <span className="truncate text-sm font-medium">{CHAMPION_MAP[id]?.name ?? id}</span>
        </>
      ) : (
        <span className="text-sm text-zinc-600">— empty —</span>
      )}
    </div>
  );
}

export default function SeriesClient() {
  const params = useParams();
  const id = String(params.id);
  const { seriesList, ready, upsert } = useSeriesStore();
  const series = useMemo(() => seriesList.find((s) => s.id === id) ?? null, [seriesList, id]);
  const [activeGame, setActiveGame] = useState(1);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");

  const game: GameDraft | null =
    series?.games.find((g) => g.number === activeGame) ?? series?.games[series.games.length - 1] ?? null;

  function updateSeries(mutator: (s: Series) => Series) {
    if (!series) return;
    upsert(mutator(structuredClone(series)));
  }

  function selectChampion(champId: string) {
    if (!series || !game) return;
    const step = currentStep(game);
    if (!step) return;
    if (championStatus(series, game, champId) !== "available") return;
    updateSeries((s) => {
      const g = s.games.find((x) => x.number === game.number)!;
      if (step.kind === "ban") {
        if (step.side === "blue") g.bansBlue.push(champId);
        else g.bansRed.push(champId);
      } else {
        if (step.side === "blue") g.picksBlue.push(champId);
        else g.picksRed.push(champId);
      }
      g.stepIndex += 1;
      return s;
    });
  }

  function undoStep() {
    if (!series || !game || game.stepIndex === 0) return;
    updateSeries((s) => {
      const g = s.games.find((x) => x.number === game.number)!;
      const prev = DRAFT_STEPS[g.stepIndex - 1];
      if (prev.kind === "ban") {
        if (prev.side === "blue") g.bansBlue.pop();
        else g.bansRed.pop();
      } else {
        if (prev.side === "blue") g.picksBlue.pop();
        else g.picksRed.pop();
      }
      g.stepIndex -= 1;
      return s;
    });
  }

  function resetGame() {
    if (!series || !game) return;
    if (!window.confirm(`Reset Game ${game.number} draft?`)) return;
    updateSeries((s) => {
      const g = s.games.find((x) => x.number === game.number)!;
      Object.assign(g, newGame(game.number));
      return s;
    });
  }

  function setWinner(side: Side | null) {
    if (!series || !game) return;
    updateSeries((s) => {
      s.games.find((x) => x.number === game.number)!.winner = side;
      return s;
    });
  }

  function startNextGame() {
    if (!series) return;
    const n = series.games.length + 1;
    updateSeries((s) => {
      s.games.push(newGame(n));
      return s;
    });
    setActiveGame(n);
  }

  if (!ready) return <main className="mx-auto max-w-6xl px-4 py-10 text-zinc-400">Loading…</main>;
  if (!series || !game) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-10">
        <p className="text-zinc-400">Series not found (it may have been deleted).</p>
        <Link href="/" className="text-sky-400 underline">← Back to all series</Link>
      </main>
    );
  }

  const step = currentStep(game);
  const locked = fearlessLocked(series, game.number);
  const score = seriesScore(series);
  const winner = seriesWinner(series);
  const complete = isDraftComplete(game);

  const visibleChamps = CHAMPIONS.filter((c) => {
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (role !== "All" && !c.tags.includes(role)) return false;
    return true;
  });

  // Series-wide pick/ban frequency for the summary panel.
  const freq = new Map<string, { picks: number; bans: number }>();
  for (const g of series.games) {
    for (const p of [...g.picksBlue, ...g.picksRed]) {
      const f = freq.get(p) ?? { picks: 0, bans: 0 };
      f.picks++;
      freq.set(p, f);
    }
    for (const b of [...g.bansBlue, ...g.bansRed]) {
      const f = freq.get(b) ?? { picks: 0, bans: 0 };
      f.bans++;
      freq.set(b, f);
    }
  }
  const topFreq = [...freq.entries()]
    .sort((a, b) => b[1].picks + b[1].bans - (a[1].picks + a[1].bans))
    .slice(0, 8);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/" className="text-sm text-sky-400 hover:underline">← All series</Link>
      <header className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">
            <span className="text-sky-400">{series.blueTeam}</span>
            <span className="mx-2 text-zinc-500">vs</span>
            <span className="text-rose-400">{series.redTeam}</span>
          </h1>
          <p className="mt-1 text-zinc-400">
            Best of {series.bestOf} · Score {score.blue}–{score.red}
            {winner ? ` · ${winner === "blue" ? series.blueTeam : series.redTeam} wins the series` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          {series.games.map((g) => (
            <button
              key={g.number}
              onClick={() => setActiveGame(g.number)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                g.number === activeGame ? "bg-sky-600 text-white" : "border border-zinc-700 text-zinc-300"
              }`}
            >
              Game {g.number}
              {g.winner ? (g.winner === "blue" ? " · B" : " · R") : ""}
            </button>
          ))}
          {canStartNextGame(series) && (
            <button onClick={startNextGame} className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-emerald-500">
              + Game {series.games.length + 1}
            </button>
          )}
        </div>
      </header>

      {/* Fearless status bar */}
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-800/60 bg-amber-950/40 px-4 py-3 text-sm">
        <span className="font-semibold text-amber-300">Fearless Draft — Game {game.number}</span>
        <span className="text-zinc-300">
          {locked.length === 0
            ? "No champions locked yet — full pool available."
            : `${locked.length} champion${locked.length > 1 ? "s" : ""} locked from earlier games (${locked
                .map((c) => CHAMPION_MAP[c]?.name ?? c)
                .join(", ")}).`}
        </span>
        <span className="ml-auto text-zinc-400">
          {173 - locked.length} / 173 champions available · Patch {PATCH}
        </span>
      </div>

      {/* Turn indicator + actions */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {step ? (
          <p className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold">
            <span className={step.side === "blue" ? "text-sky-400" : "text-rose-400"}>
              {step.side === "blue" ? series.blueTeam : series.redTeam}
            </span>{" "}
            {step.kind === "ban" ? "bans" : "picks"} now
            <span className="ml-2 text-zinc-500">
              (step {game.stepIndex + 1}/20 · {step.kind} {step.label})
            </span>
          </p>
        ) : (
          <p className="rounded-full bg-emerald-900 px-4 py-2 text-sm font-semibold text-emerald-200">
            Draft complete — pick a winner below to close Game {game.number}.
          </p>
        )}
        <button onClick={undoStep} disabled={game.stepIndex === 0} className="rounded-lg border border-zinc-700 px-3 py-2 text-sm disabled:opacity-40">
          ↩ Undo
        </button>
        <button onClick={resetGame} className="rounded-lg border border-zinc-700 px-3 py-2 text-sm hover:border-rose-500">
          Reset game
        </button>
        {complete && (
          <span className="flex items-center gap-2 text-sm">
            Winner:
            <button
              onClick={() => setWinner("blue")}
              className={`rounded-lg px-3 py-1.5 font-semibold ${game.winner === "blue" ? "bg-sky-600 text-white" : "border border-sky-700 text-sky-300"}`}
            >
              {series.blueTeam}
            </button>
            <button
              onClick={() => setWinner("red")}
              className={`rounded-lg px-3 py-1.5 font-semibold ${game.winner === "red" ? "bg-rose-600 text-white" : "border border-rose-700 text-rose-300"}`}
            >
              {series.redTeam}
            </button>
            {game.winner && (
              <button onClick={() => setWinner(null)} className="text-zinc-500 underline">clear</button>
            )}
          </span>
        )}
      </div>

      {/* Draft board */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-sky-900 bg-zinc-900 p-4">
          <h2 className="font-semibold text-sky-300">{series.blueTeam} — Blue side</h2>
          <h3 className="mt-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase">Picks</h3>
          <div className="mt-1 space-y-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Slot key={i} id={game.picksBlue[i] ?? null} label={`B${i + 1}`} tone="blue" />
            ))}
          </div>
          <h3 className="mt-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase">Bans</h3>
          <div className="mt-1 space-y-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Slot key={i} id={game.bansBlue[i] ?? null} label={`ban ${i + 1}`} tone="ban" />
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Roles covered: {compTags(game.picksBlue, (id) => CHAMPION_MAP[id]?.tags ?? []).join(", ") || "—"}
          </p>
        </section>
        <section className="rounded-2xl border border-rose-900 bg-zinc-900 p-4">
          <h2 className="font-semibold text-rose-300">{series.redTeam} — Red side</h2>
          <h3 className="mt-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase">Picks</h3>
          <div className="mt-1 space-y-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Slot key={i} id={game.picksRed[i] ?? null} label={`R${i + 1}`} tone="red" />
            ))}
          </div>
          <h3 className="mt-3 text-xs font-semibold tracking-wide text-zinc-500 uppercase">Bans</h3>
          <div className="mt-1 space-y-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Slot key={i} id={game.bansRed[i] ?? null} label={`ban ${i + 1}`} tone="ban" />
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Roles covered: {compTags(game.picksRed, (id) => CHAMPION_MAP[id]?.tags ?? []).join(", ") || "—"}
          </p>
        </section>
      </div>

      {/* Champion picker */}
      <section className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search champion…"
            className="w-64 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 outline-none focus:border-sky-500"
          />
          <div className="flex flex-wrap gap-1.5">
            {ROLES.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  role === r ? "bg-sky-600 text-white" : "border border-zinc-700 text-zinc-400"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs text-zinc-500">
            {visibleChamps.length} champions · Click to {step ? `${step.kind} for ${step.side === "blue" ? series.blueTeam : series.redTeam}` : "— draft finished"}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9">
          {visibleChamps.map((c) => {
            const status = championStatus(series, game, c.id);
            const gs = gridStatById.get(c.id);
            const disabled = status !== "available" || !step;
            return (
              <button
                key={c.id}
                disabled={disabled}
                onClick={() => selectChampion(c.id)}
                title={`${c.name}, ${c.title} — ${c.tags.join(" / ")}${gs ? ` · Pro: ${(gs.pickRate * 100).toFixed(1)}% pick, ${(gs.winRate * 100).toFixed(0)}% win` : ""}`}
                className={`group relative rounded-xl border p-2 text-center transition ${
                  status === "available"
                    ? "border-zinc-800 bg-zinc-900 hover:border-sky-500 hover:bg-zinc-800"
                    : status === "fearless-locked"
                      ? "border-amber-900 bg-amber-950/30 opacity-60"
                      : "border-zinc-800 bg-zinc-900 opacity-40"
                }`}
              >
                <Image src={c.img} alt={c.name} width={56} height={56} className="mx-auto rounded-lg" loading="lazy" />
                <span className="mt-1 block truncate text-xs font-medium">{c.name}</span>
                <span className="block truncate text-[10px] text-zinc-500">{c.tags.join(" · ")}</span>
                {GRID_STATS_AVAILABLE && gs && gs.games >= 10 && (
                  <span className="mt-0.5 block text-[10px] text-emerald-400">
                    Pro {(gs.pickRate * 100).toFixed(0)}% pick · {(gs.winRate * 100).toFixed(0)}% win
                  </span>
                )}
                {status === "fearless-locked" && (
                  <span className="absolute top-1 right-1 rounded bg-amber-600 px-1 text-[9px] font-bold text-white">LOCKED</span>
                )}
                {status === "picked" && (
                  <span className="absolute top-1 right-1 rounded bg-sky-600 px-1 text-[9px] font-bold text-white">PICKED</span>
                )}
                {status === "banned" && (
                  <span className="absolute top-1 right-1 rounded bg-zinc-600 px-1 text-[9px] font-bold text-white">BANNED</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Series summary */}
      <section className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-lg font-semibold">Series summary</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-left text-zinc-500">
                <th className="py-1 pr-2">Game</th>
                <th className="py-1 pr-2 text-sky-300">{series.blueTeam} picks</th>
                <th className="py-1 pr-2 text-rose-300">{series.redTeam} picks</th>
                <th className="py-1 pr-2">Bans (B / R)</th>
                <th className="py-1">Winner</th>
              </tr>
            </thead>
            <tbody>
              {series.games.map((g) => (
                <tr key={g.number} className="border-t border-zinc-800">
                  <td className="py-2 pr-2 font-semibold">Game {g.number}</td>
                  <td className="py-2 pr-2">{g.picksBlue.map((id) => CHAMPION_MAP[id]?.name ?? id).join(", ") || "—"}</td>
                  <td className="py-2 pr-2">{g.picksRed.map((id) => CHAMPION_MAP[id]?.name ?? id).join(", ") || "—"}</td>
                  <td className="py-2 pr-2 text-zinc-400">
                    {g.bansBlue.length + g.bansRed.length === 0
                      ? "—"
                      : `${g.bansBlue.map((id) => CHAMPION_MAP[id]?.name ?? id).join(", ")} / ${g.bansRed.map((id) => CHAMPION_MAP[id]?.name ?? id).join(", ")}`}
                  </td>
                  <td className="py-2">{g.winner === "blue" ? series.blueTeam : g.winner === "red" ? series.redTeam : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {topFreq.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-zinc-300">Most contested champions in this series</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {topFreq.map(([id, f]) => (
                <li key={id} className="flex items-center gap-1.5 rounded-full border border-zinc-700 px-3 py-1 text-xs">
                  <ChampImg id={id} size={20} />
                  {CHAMPION_MAP[id]?.name ?? id}
                  <span className="text-zinc-500">
                    {f.picks} pick{f.picks !== 1 ? "s" : ""} · {f.bans} ban{f.bans !== 1 ? "s" : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {!complete && game.winner === null && (
          <p className="mt-3 text-xs text-zinc-500">
            Tip: finish the draft (20 steps), set the winner, then start the next game — the
            champions picked here will be Fearless-locked there.
          </p>
        )}
      </section>
    </main>
  );
}
