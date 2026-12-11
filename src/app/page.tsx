"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { newSeries, seriesScore, seriesWinner } from "@/lib/draft";
import { useSeriesStore } from "@/lib/store";

export default function Home() {
  const router = useRouter();
  const { seriesList, ready, upsert, remove } = useSeriesStore();
  const [blueTeam, setBlueTeam] = useState("Cloud9 Kia");
  const [redTeam, setRedTeam] = useState("Opponent");
  const [bestOf, setBestOf] = useState<3 | 5>(5);

  function createSeries() {
    const blue = blueTeam.trim() || "Blue Team";
    const red = redTeam.trim() || "Red Team";
    const s = newSeries(blue, red, bestOf);
    upsert(s);
    router.push(`/series/${s.id}`);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold tracking-widest text-sky-400 uppercase">
          Cloud9 x JetBrains Hackathon 2026 · Category 2 (LoL)
        </p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Fearless Draft Organizer</h1>
        <p className="mt-3 max-w-2xl text-zinc-400">
          A draft management tool for League of Legends coaches. Run a full best-of series
          draft — bans and picks in official pro order — with Fearless Draft enforced:
          champions picked in an earlier game can&apos;t be picked again. No spreadsheets,
          no missed locks.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link href="/meta" className="rounded-full bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-500">
            Pro meta &amp; GRID stats →
          </Link>
          <a
            href="https://cloud9.devpost.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-zinc-700 px-4 py-2 font-semibold hover:border-zinc-500"
          >
            Hackathon page ↗
          </a>
        </div>
      </header>

      {/* Create series */}
      <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-lg font-semibold">Start a new series</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <label className="block">
            <span className="text-xs font-semibold tracking-wide text-sky-400 uppercase">Blue side</span>
            <input
              value={blueTeam}
              onChange={(e) => setBlueTeam(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-sky-500"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold tracking-wide text-rose-400 uppercase">Red side</span>
            <input
              value={redTeam}
              onChange={(e) => setRedTeam(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-sky-500"
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">Format</span>
            <select
              value={bestOf}
              onChange={(e) => setBestOf(Number(e.target.value) as 3 | 5)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 outline-none focus:border-sky-500"
            >
              <option value={3}>Best of 3</option>
              <option value={5}>Best of 5</option>
            </select>
          </label>
          <div className="flex items-end">
            <button
              onClick={createSeries}
              className="w-full rounded-lg bg-sky-600 px-4 py-2 font-semibold text-white hover:bg-sky-500"
            >
              Create series →
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Series are saved in your browser (localStorage) — no account needed for this prototype.
        </p>
      </section>

      {/* Series list */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">Your series</h2>
        {!ready ? (
          <p className="mt-3 text-zinc-500">Loading…</p>
        ) : seriesList.length === 0 ? (
          <p className="mt-3 rounded-2xl border border-dashed border-zinc-800 p-5 text-zinc-500">
            No series yet. Create one above — try a Best of 5: in Fearless Draft, by Game 5
            up to 40 champions can be locked out of the pool.
          </p>
        ) : (
          <ul className="mt-3 space-y-3">
            {seriesList.map((s) => {
              const score = seriesScore(s);
              const winner = seriesWinner(s);
              return (
                <li key={s.id} className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-3">
                  <Link href={`/series/${s.id}`} className="min-w-0 flex-1">
                    <span className="block truncate font-semibold hover:text-sky-300">
                      {s.blueTeam} <span className="text-zinc-500">vs</span> {s.redTeam}
                    </span>
                    <span className="text-sm text-zinc-400">
                      Best of {s.bestOf} · {s.games.length} game{s.games.length > 1 ? "s" : ""} drafted ·{" "}
                      Score {score.blue}–{score.red}
                      {winner ? ` · ${winner === "blue" ? s.blueTeam : s.redTeam} wins the series` : ""}
                    </span>
                  </Link>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete series "${s.name}"?`)) remove(s.id);
                    }}
                    className="rounded-lg border border-zinc-700 px-3 py-1 text-sm text-zinc-400 hover:border-rose-500 hover:text-rose-300"
                  >
                    Delete
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* How Fearless works */}
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <h3 className="font-semibold text-sky-300">1 · Draft in pro order</h3>
          <p className="mt-2 text-sm text-zinc-400">
            6 bans, 6 picks, 4 bans, 4 picks — the exact LoL pro pick/ban sequence. The app
            always shows whose turn it is and what to do next.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <h3 className="font-semibold text-sky-300">2 · Fearless locks apply</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Any champion picked in Game 1 is unavailable in Games 2–5, for both teams. Bans
            don&apos;t carry over — only picks lock. The pool visibly shrinks each game.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
          <h3 className="font-semibold text-sky-300">3 · Review &amp; adapt</h3>
          <p className="mt-2 text-sm text-zinc-400">
            The series summary shows every game&apos;s draft, the Fearless pool used, and which
            champions were picked or banned most — plus pro-play tendencies from GRID data.
          </p>
        </div>
      </section>

      <footer className="mt-10 text-xs text-zinc-600">
        Built for the Cloud9 x JetBrains: Sky&apos;s the Limit Hackathon 2026 (Category 2).
        Champion data: Riot Games Data Dragon (patch 16.24.1). Pro stats: official GRID
        starter data (optional for the category). Not affiliated with Cloud9, JetBrains, Riot
        Games or GRID.
      </footer>
    </main>
  );
}
