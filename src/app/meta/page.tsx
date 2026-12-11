import Link from "next/link";
import { CHAMPIONS, PATCH } from "@/data/champions";
import { GRID_STATS, GRID_STATS_AVAILABLE, GRID_STATS_NOTE, GRID_TOTAL_GAMES } from "@/data/gridStats";

export default function MetaPage() {
  const sorted = [...GRID_STATS].sort((a, b) => b.games - a.games).slice(0, 20);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link href="/" className="text-sm text-sky-400 hover:underline">← Back to draft organizer</Link>
      <h1 className="mt-2 text-3xl font-bold">Pro meta &amp; GRID data</h1>
      <p className="mt-2 max-w-2xl text-zinc-400">
        Draft tendencies from official GRID esports data (LCK, LEC, LTA North/South, LCS —
        2025–2026 seasons) power the pick-rate / win-rate hints shown on champions in the
        draft board, so a coach can see what the pros actually play before banning it.
      </p>

      <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-lg font-semibold">GRID starter data — status</h2>
        {!GRID_STATS_AVAILABLE ? (
          <div className="mt-2 text-sm text-zinc-300">
            <p>
              <span className="font-semibold text-amber-300">Pending:</span> {GRID_STATS_NOTE}
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-400">
              <li>Source repo (public): github.com/cloud9esports/stl-hackathon-2026-grid-starter</li>
              <li>Local clone verified: <code>lol/</code> 745 series + <code>meta/</code> lookup tables (teams, players, rosters, games, characters, tournaments).</li>
              <li>Plan: aggregate pick counts + win rates per champion from <code>meta/rosters.csv</code> + <code>meta/games.csv</code> only (no raw event feeds needed). Aggregates are explicitly allowed to be committed by the starter repo README; raw <code>.zst</code> / <code>.jsonl</code> files must never enter this repo.</li>
              <li>Until the aggregates land, the draft board works fully on the public Riot Data Dragon roster ({CHAMPIONS.length} champions, patch {PATCH}).</li>
            </ul>
          </div>
        ) : (
          <p className="mt-2 text-sm text-zinc-300">
            Aggregates computed from {GRID_TOTAL_GAMES.toLocaleString()} pro games (GRID data,
            2025–2026). Pick rate = share of games the champion was picked.
          </p>
        )}
      </section>

      {GRID_STATS_AVAILABLE && (
        <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <h2 className="text-lg font-semibold">Most-picked champions in pro play</h2>
          <table className="mt-3 w-full text-sm">
            <thead>
              <tr className="text-left text-zinc-500">
                <th className="py-1">Champion</th>
                <th className="py-1">Games</th>
                <th className="py-1">Pick rate</th>
                <th className="py-1">Win rate</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((s) => (
                <tr key={s.id} className="border-t border-zinc-800">
                  <td className="py-2 font-medium">{s.name}</td>
                  <td className="py-2">{s.games}</td>
                  <td className="py-2">{(s.pickRate * 100).toFixed(1)}%</td>
                  <td className="py-2">{(s.winRate * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-lg font-semibold">Champion pool (Riot Data Dragon, patch {PATCH})</h2>
        <p className="mt-2 text-sm text-zinc-400">
          {CHAMPIONS.length} champions. Roster, roles and art come from Riot&apos;s public Data
          Dragon CDN — no key needed, free to use for identification in a fan/coaching tool.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CHAMPIONS.slice(0, 60).map((c) => (
            <span key={c.id} className="rounded-full border border-zinc-700 px-2.5 py-0.5 text-xs text-zinc-300">
              {c.name}
            </span>
          ))}
          <span className="rounded-full border border-zinc-700 px-2.5 py-0.5 text-xs text-zinc-500">
            + {CHAMPIONS.length - 60} more…
          </span>
        </div>
      </section>

      <p className="mt-6 text-xs text-zinc-600">
        Data sources: Riot Games Data Dragon (champion roster) and GRID official esports data
        via the Cloud9 hackathon starter repo (pro-play aggregates only; raw GRID files are
        never committed). Not affiliated with Cloud9, JetBrains, Riot Games or GRID.
      </p>
    </main>
  );
}
