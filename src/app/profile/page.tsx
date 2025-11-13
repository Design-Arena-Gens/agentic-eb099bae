"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [level, setLevel] = useState("N5");
  const [theme, setTheme] = useState("system");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me").then(r=>r.json()).then(d=>{
      setUser(d.user);
      if (d.user) {
        setLevel(d.user.jlptLevel);
        setTheme(d.user.theme || "system");
        setName(d.user.name || "");
      }
    });
  }, []);

  async function save() {
    setSaving(true);
    await fetch("/api/profile/update", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ jlptLevel: level, theme, name }) });
    setSaving(false);
    router.refresh();
  }

  async function signOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.replace("/signin");
  }

  if (!user) return <p>Loading...</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium">Display name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">JLPT Level</label>
          <select value={level} onChange={e=>setLevel(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2">
            {(["N5","N4","N3","N2","N1"] as const).map(l=> <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Theme</label>
          <select value={theme} onChange={e=>setTheme(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2">
            {(["system","light","dark"] as const).map(l=> <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>
      <div className="flex gap-3">
        <button onClick={save} disabled={saving} className="rounded-md bg-pink-600 px-4 py-2 text-white hover:bg-pink-700 disabled:opacity-50">{saving ? "Saving..." : "Save changes"}</button>
        <button onClick={signOut} className="rounded-md border px-4 py-2 hover:bg-black/5 dark:hover:bg-white/10">Sign out</button>
      </div>
    </div>
  );
}
