// Tiny localStorage-backed store for series (prototype: no backend needed).
// Implemented with useSyncExternalStore — the sanctioned React pattern for
// reading an external store (localStorage) without a setState-in-effect.
"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Series } from "./draft";

const KEY = "fearless-draft-series-v1";
const EVENT = "fearless-draft-store-changed";

function load(): Series[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Series[]) : [];
  } catch {
    return [];
  }
}

let cache: Series[] | null = null;

function getSnapshot(): Series[] {
  if (cache === null) cache = load();
  return cache;
}

function getServerSnapshot(): Series[] {
  return [];
}

function subscribe(onChange: () => void): () => void {
  const handler = () => {
    cache = null;
    onChange();
  };
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useSeriesStore() {
  const seriesList = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const save = useCallback((next: Series[]) => {
    cache = next;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // storage full / unavailable: keep in-memory state only
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const upsert = useCallback(
    (s: Series) => {
      const cur = getSnapshot();
      const idx = cur.findIndex((x) => x.id === s.id);
      const next = idx >= 0 ? cur.map((x) => (x.id === s.id ? s : x)) : [s, ...cur];
      save(next);
    },
    [save],
  );

  const remove = useCallback(
    (id: string) => {
      save(getSnapshot().filter((x) => x.id !== id));
    },
    [save],
  );

  // `ready` is kept for callers: with useSyncExternalStore the client snapshot
  // is available from the first client render, so the store is always ready.
  return { seriesList, ready: true, upsert, remove };
}
