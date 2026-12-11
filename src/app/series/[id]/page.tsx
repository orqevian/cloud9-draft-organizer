import { Suspense } from "react";
import SeriesClient from "./SeriesClient";

// Fully client-side page (state lives in localStorage); useParams() is read
// inside <Suspense> in SeriesClient, so prerendering can proceed.
export default function SeriesPage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-6xl px-4 py-10 text-zinc-400">Loading…</main>}>
      <SeriesClient />
    </Suspense>
  );
}
