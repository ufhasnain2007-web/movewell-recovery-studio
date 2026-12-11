import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in | ASAN PHYSIO" },
      { name: "description", content: "Patients and doctors sign in to ASAN PHYSIO to track exercise sessions and reports." },
      { property: "og:title", content: "Sign in | ASAN PHYSIO" },
      { property: "og:description", content: "Patients and doctors sign in to ASAN PHYSIO to track exercise sessions and reports." },
    ],
  }),
  component: AuthPage,
});

const input = "w-full rounded border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary";

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [role, setRole] = useState<"patient" | "doctor">("patient");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setMsg("");
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMsg(error.message);
      navigate({ to: "/dashboard" });
    } else {
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { emailRedirectTo: window.location.origin + "/dashboard", data: { full_name: name, role } },
      });
      setBusy(false);
      if (error) return setMsg(error.message);
      if (data.session) navigate({ to: "/dashboard" });
      else setMsg("Check your email and click the confirmation link, then sign in.");
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-lg bg-card p-8 shadow-xl">
        <Link to="/" className="font-display text-2xl font-bold text-deep">ASAN PHYSIO<span className="text-sage">.</span></Link>
        <h1 className="mt-4 text-3xl text-deep">{mode === "in" ? "Welcome back" : "Create your account"}</h1>
        {mode === "up" && (
          <>
            <div className="mt-6 grid grid-cols-2 gap-2">
              {(["patient", "doctor"] as const).map((r) => (
                <button type="button" key={r} onClick={() => setRole(r)}
                  className={`rounded border py-3 text-xs font-bold tracking-widest ${role === r ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
                  {r === "patient" ? "I'M A PATIENT" : "I'M A DOCTOR"}
                </button>
              ))}
            </div>
            <input className={`${input} mt-4`} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          </>
        )}
        <input className={`${input} mt-4`} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className={`${input} mt-4`} type="password" placeholder="Password (min 6 characters)" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} required />
        {msg && <p className="mt-4 text-sm text-destructive">{msg}</p>}
        <button disabled={busy} className="mt-6 w-full rounded bg-primary py-3 text-xs font-bold tracking-widest text-primary-foreground hover:bg-deep disabled:opacity-60">
          {busy ? "PLEASE WAIT…" : mode === "in" ? "SIGN IN" : "SIGN UP"}
        </button>
        <button type="button" onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }} className="mt-4 w-full text-sm text-muted-foreground hover:text-primary">
          {mode === "in" ? "New here? Create an account" : "Already have an account? Sign in"}
        </button>
      </form>
    </div>
  );
}
