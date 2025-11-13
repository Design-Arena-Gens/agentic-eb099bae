"use client";
import { useEffect, useMemo, useState } from "react";
import vocabN5 from "@/data/n5_vocabulary";
import grammarN5 from "@/data/n5_grammar";

function sample<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const res: T[] = [];
  while (n-- > 0 && copy.length) {
    const i = Math.floor(Math.random() * copy.length);
    res.push(copy.splice(i, 1)[0]);
  }
  return res;
}

export default function StudyPage() {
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

  const vocab = useMemo(() => {
    const target = level === "N5" ? vocabN5 : vocabN5; // simple demo
    return sample(target, 5);
  }, [level]);

  const grammar = useMemo(() => {
    const target = level === "N5" ? grammarN5 : grammarN5; // simple demo
    return sample(target, 3);
  }, [level]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Study Hub</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{name ? `Welcome ${name}. `: ''}Today's picks tuned for {level}.</p>
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Vocabulary</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {vocab.map((v, i) => (
            <div key={i} className="rounded-md border p-3">
              <div className="text-xl font-bold">{v.jp} <span className="text-sm text-zinc-500">{v.kana}</span></div>
              <div className="text-sm">{v.en}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Grammar</h2>
        <div className="space-y-3">
          {grammar.map((g, i) => (
            <div key={i} className="rounded-md border p-3">
              <div className="font-semibold">{g.point}</div>
              <div className="text-sm text-zinc-600 dark:text-zinc-400">{g.example}</div>
            </div>
          ))}
        </div>
      </section>

      <Translator />
    </div>
  );
}

function Translator() {
  const [text, setText] = useState("");
  const [direction, setDirection] = useState<"ja-en" | "en-ja">("ja-en");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function translate() {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const q = encodeURIComponent(text);
      const [from, to] = direction.split("-");
      const url = `https://api.mymemory.translated.net/get?q=${q}&langpair=${from}|${to}`;
      const res = await fetch(url);
      const data = await res.json();
      const translated = data?.responseData?.translatedText || "";
      setResult(translated);
    } catch (e) {
      setResult("Translation failed. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">AI Translator</h2>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="????English" className="min-h-24 w-full rounded-md border bg-transparent p-3" />
        <div className="flex flex-col gap-2">
          <select value={direction} onChange={e=>setDirection(e.target.value as any)} className="rounded-md border bg-transparent px-3 py-2">
            <option value="ja-en">Japanese ? English</option>
            <option value="en-ja">English ? Japanese</option>
          </select>
          <button onClick={translate} disabled={loading} className="rounded-md bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 disabled:opacity-50">{loading ? "Translating..." : "Translate"}</button>
        </div>
      </div>
      {result !== null && (
        <div className="rounded-md border p-3 text-sm">
          {result}
        </div>
      )}
    </section>
  );
}
