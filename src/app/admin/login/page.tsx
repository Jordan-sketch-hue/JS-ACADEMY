"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: fd.get("password") }),
    });
    setLoading(false);
    if (res.ok) {
      router.replace("/admin");
    } else {
      setErr("Invalid password. Try again.");
    }
  }

  return (
    <main className="container max-w-md py-20">
      <div className="card p-8">
        <p className="eyebrow">Private workspace</p>
        <h1 className="mt-3 text-3xl font-extrabold text-[#123d2b]">Admin sign in</h1>
        <p className="mt-2 text-sm text-[#68776d]">Enter the admin password to continue.</p>
        {err && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>
        )}
        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <label className="block">
            <span className="label">Password</span>
            <input name="password" type="password" required className="field" />
          </label>
          <button disabled={loading} className="btn btn-primary w-full">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
