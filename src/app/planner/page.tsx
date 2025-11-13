"use client";
import { useEffect, useMemo, useState } from "react";

function generatePlan(level: string) {
  const weeks = level === "N5" ? 8 : level === "N4" ? 12 : 16;
  const vocabPerWeek = level === "N5" ? 50 : level === "N4" ? 60 : 80;
  const grammarPerWeek = level === "N5" ? 5 : level === "N4" ? 7 : 10;
  const kanjiPerWeek = level === "N5" ? 15 : level === "N4" ? 25 : 40;
  return Array.from({ length: weeks }).map((_, i) => ({
    week: i + 1,
    goals: [
      `${vocabPerWeek} new vocabulary (with SRS review)`,
      `${grammarPerWeek} grammar points and example sentences`,
      `${kanjiPerWeek} kanji writing + readings`,
      `Listening: 2x 15min anime clips with jp subs`,
      `Speaking: 2 shadowing sessions (10 min)`
    ],
  }));
}

export default function PlannerPage() {
  const [level, setLevel] = useState("N5");
  const [name, setName] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetch("/api/auth/me").then(r=>r.json()).then(d=>{
      if (d.user) {
        setLevel(d.user.jlptLevel);
        setName(d.user.name);
      }
    });
  }, []);

  const plan = useMemo(() => generatePlan(level), [level]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Study Planner</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{name ? `Hi ${name}, ` : ''}your plan is tuned for {level}. Adjust as you like.</p>
      </div>
      <div className="flex items-center gap-3">
        <label className="text-sm">JLPT Level</label>
        <select value={level} onChange={e=>setLevel(e.target.value)} className="rounded-md border bg-transparent px-3 py-2">
          {(["N5","N4","N3","N2","N1"] as const).map(l=> <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <ol className="space-y-4">
        {plan.map(w => (
          <li key={w.week} className="rounded-lg border p-4">
            <div className="mb-2 font-semibold">Week {w.week}</div>
            <ul className="list-disc pl-6 text-sm">
              {w.goals.map((g, i) => <li key={i}>{g}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
