"use client";
import { useState } from "react";

export default function Login() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      if (res.ok) return window.location.assign("/admin");
      setError((await res.json()).error);
    } catch {
      setError("Could not reach the server.");
    }
    setBusy(false);
  }

  return (
    <main className="grid min-h-screen place-items-center p-5">
      <form onSubmit={submit} method="post" className="card w-full max-w-sm space-y-4 !p-8">
        <h1 className="text-2xl font-extrabold">Admin sign in</h1>
        <label className="block text-sm font-semibold">Email<input className="field mt-2" name="email" type="email" required autoComplete="username" /></label>
        <label className="block text-sm font-semibold">Password<input className="field mt-2" name="password" type="password" required autoComplete="current-password" /></label>
        {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
