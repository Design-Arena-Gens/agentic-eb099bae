"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignInPage() {
  const router = useRouter();
  const [redirect, setRedirect] = useState("/study");
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      setRedirect(url.searchParams.get("redirect") || "/study");
    } catch {}
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [jlpt, setJlpt] = useState("N5");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, jlptLevel: jlpt }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Sign in failed");
      return;
    }
    router.replace(redirect);
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Sign in / Create account</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2" placeholder="Sakura" />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2" placeholder="you@example.com" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2" placeholder="????????" required />
        </div>
        <div>
          <label className="block text-sm font-medium">JLPT Level</label>
          <select value={jlpt} onChange={e=>setJlpt(e.target.value)} className="mt-1 w-full rounded-md border bg-transparent px-3 py-2">
            {(["N5","N4","N3","N2","N1"] as const).map(l=> <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="w-full rounded-md bg-pink-600 px-4 py-2 font-medium text-white hover:bg-pink-700 disabled:opacity-50">
          {loading ? "Signing in..." : "Continue"}
        </button>
      </form>
    </div>
  );
}
