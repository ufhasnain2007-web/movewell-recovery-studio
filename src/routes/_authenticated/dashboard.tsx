import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard | ASAN PHYSIO" },
      { name: "description", content: "Your ASAN PHYSIO exercise reports and patients." },
      { property: "og:title", content: "Dashboard | ASAN PHYSIO" },
      { property: "og:description", content: "Your ASAN PHYSIO exercise reports and patients." },
    ],
  }),
  component: Dashboard,
});

type Profile = { id: string; full_name: string; doctor_id: string | null };
type Report = { id: string; patient_id: string; exercise: string; reps: number; good_reps: number; accuracy: number; best_angle: number; duration_seconds: number; angles: unknown; created_at: string };

function Dashboard() {
  const navigate = useNavigate();
  const [me, setMe] = useState<Profile | null>(null);
  const [role, setRole] = useState<"doctor" | "patient" | null>(null);
  const [doctors, setDoctors] = useState<Profile[]>([]);
  const [patients, setPatients] = useState<Profile[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  async function load() {
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) return;
    const uid = u.user.id;
    const [{ data: prof }, { data: roles }] = await Promise.all([
      supabase.from("profiles").select("id, full_name, doctor_id").eq("id", uid).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", uid),
    ]);
    const r = roles?.some((x) => x.role === "doctor") ? "doctor" : "patient";
    setMe(prof); setRole(r);
    const { data: reps } = await supabase.from("session_reports").select("*").order("created_at", { ascending: false }).limit(200);
    setReports((reps ?? []) as Report[]);
    if (r === "doctor") {
      const { data } = await supabase.from("profiles").select("id, full_name, doctor_id").eq("doctor_id", uid).order("full_name").limit(500);
      setPatients(data ?? []);
    } else {
      const { data: dr } = await supabase.from("user_roles").select("user_id").eq("role", "doctor").limit(500);
      // doctor roles are only readable by self, so read doctor profiles directly
      void dr;
      const { data } = await supabase.from("profiles").select("id, full_name, doctor_id").neq("id", uid).order("full_name").limit(500);
      setDoctors(data ?? []);
    }
  }
  useEffect(() => { load(); }, []);

  async function chooseDoctor(id: string) {
    if (!me) return;
    await supabase.from("profiles").update({ doctor_id: id || null }).eq("id", me.id);
    load();
  }

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const shown = role === "doctor" ? reports.filter((r) => !selected || r.patient_id === selected) : reports;
  const nameOf = (id: string) => patients.find((p) => p.id === id)?.full_name || "Patient";

  return (
    <div className="min-h-screen bg-background">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card px-[6%] py-4">
        <Link to="/" className="font-display text-2xl font-bold tracking-wide text-deep">ASAN PHYSIO<span className="text-sage">.</span></Link>
        <div className="flex items-center gap-4 text-sm">
          {role === "patient" && <Link to="/session" className="rounded bg-primary px-5 py-2 text-xs font-bold tracking-widest text-primary-foreground hover:bg-deep">START SESSION</Link>}
          <button onClick={signOut} className="text-muted-foreground hover:text-primary">Sign out</button>
        </div>
      </header>
      <main className="mx-auto w-[min(1200px,92%)] py-10">
        <p className="text-[11px] font-bold tracking-[0.2em] text-sage">{role === "doctor" ? "DOCTOR PORTAL" : "PATIENT PORTAL"}</p>
        <h1 className="mt-2 text-4xl font-semibold text-deep">Hello{me?.full_name ? `, ${me.full_name}` : ""}</h1>

        {role === "patient" && (
          <div className="mt-6 rounded-lg border border-border bg-card p-5">
            <p className="text-sm text-muted-foreground">Your doctor (they'll see all your session reports):</p>
            <select value={me?.doctor_id ?? ""} onChange={(e) => chooseDoctor(e.target.value)} className="mt-2 w-full max-w-sm rounded border border-border bg-background px-3 py-2 text-sm">
              <option value="">— Choose a doctor —</option>
              {doctors.map((d) => <option key={d.id} value={d.id}>Dr. {d.full_name || "Unnamed"}</option>)}
            </select>
            {doctors.length === 0 && <p className="mt-2 text-xs text-muted-foreground">No doctors have signed up yet.</p>}
          </div>
        )}

        {role === "doctor" && (
          <div className="mt-6">
            <p className="text-sm text-muted-foreground">Your patients ({patients.length}) — click one to filter reports.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={() => setSelected(null)} className={`rounded-full border px-4 py-2 text-sm ${!selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>All</button>
              {patients.map((p) => (
                <button key={p.id} onClick={() => setSelected(p.id)} className={`rounded-full border px-4 py-2 text-sm ${selected === p.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{p.full_name || "Unnamed"}</button>
              ))}
            </div>
            {patients.length === 0 && <p className="mt-3 text-sm text-muted-foreground">No patients yet. Patients pick you as their doctor from their dashboard.</p>}
          </div>
        )}

        <section className="mt-10">
          <h2 className="text-2xl text-deep">Session reports</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {shown.length === 0 && <p className="text-sm text-muted-foreground">No reports yet.</p>}
            {shown.map((r) => (
              <div key={r.id} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl text-deep">{r.exercise}</h3>
                    <p className="text-xs text-muted-foreground">{role === "doctor" && `${nameOf(r.patient_id)} · `}{new Date(r.created_at).toLocaleString()}</p>
                  </div>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{r.accuracy}%</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">Reps <b className="text-deep">{r.reps}</b> · Good <b className="text-deep">{r.good_reps}</b> · Best angle <b className="text-deep">{r.best_angle}°</b> · {r.duration_seconds}s</p>
                <Spark values={Array.isArray(r.angles) ? (r.angles as number[]) : []} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Spark({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 300},${80 - (Math.max(0, Math.min(180, v)) / 180) * 80}`).join(" ");
  return (
    <svg viewBox="0 0 300 80" className="mt-3 h-20 w-full rounded bg-secondary">
      <polyline points={pts} fill="none" stroke="var(--primary)" strokeWidth="2" />
    </svg>
  );
}
