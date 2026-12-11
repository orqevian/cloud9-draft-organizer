import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fearless Draft Organizer — LoL Draft Management for Coaches",
  description:
    "A League of Legends draft organizer supporting Fearless Draft rules: track bans and picks across a best-of series, lock champions picked in earlier games, and prepare drafts with pro-play data from GRID.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
