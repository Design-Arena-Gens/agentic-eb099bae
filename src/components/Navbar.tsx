"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<{ email: string; jlptLevel: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => setUser(d.user));
  }, []);

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="text-xl">???</span>
          <span className="text-xs text-pink-600 dark:text-pink-400">Anime JLPT</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/study" className="hover:text-pink-600">Study</Link>
            <Link href="/planner" className="hover:text-pink-600">Planner</Link>
            <Link href="/profile" className="hover:text-pink-600">Profile{user ? ` (${user.jlptLevel})` : ''}</Link>
          </div>
          <ThemeToggle />
          <button className="md:hidden rounded-md border p-2" onClick={() => setIsOpen(v => !v)} aria-label="Toggle menu">?</button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden border-t px-4 py-3 space-y-2">
          <Link href="/study" className="block">Study</Link>
          <Link href="/planner" className="block">Planner</Link>
          <Link href="/profile" className="block">Profile{user ? ` (${user.jlptLevel})` : ''}</Link>
        </div>
      )}
    </nav>
  );
}
