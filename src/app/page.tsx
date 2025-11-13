"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => { fetch("/api/auth/me").then(r=>r.json()).then(d=>setUser(d.user)); }, []);
  return (
    <div className="relative overflow-hidden rounded-xl border bg-gradient-to-br from-pink-200/40 via-purple-200/40 to-blue-200/40 p-8 dark:from-pink-900/20 dark:via-purple-900/20 dark:to-blue-900/20">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-3xl font-extrabold leading-tight">
          Master JLPT with an Anime-themed Coach
        </h1>
        <p className="text-zinc-700 dark:text-zinc-300">
          Adaptive lessons, a smart planner, and a built-in translator. Tell us your JLPT level and we tune everything for you.
        </p>
        <div className="flex flex-wrap gap-3">
          {user ? (
            <>
              <Link href="/study" className="rounded-md bg-pink-600 px-4 py-2 font-medium text-white hover:bg-pink-700">Continue Study</Link>
              <Link href="/planner" className="rounded-md border px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10">View Planner</Link>
            </>
          ) : (
            <Link href="/signin" className="rounded-md bg-pink-600 px-4 py-2 font-medium text-white hover:bg-pink-700">Get Started</Link>
          )}
        </div>
      </div>
      <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-64 w-64 rounded-full bg-purple-500/20 blur-3xl" />
    </div>
  );
}
