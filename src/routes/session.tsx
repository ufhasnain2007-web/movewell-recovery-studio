import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { EXERCISES, angleAt, initialRepState, stepRep, type Exercise, type RepState } from "@/lib/exercises";

export const Route = createFileRoute("/session")({
  head: () => ({
    meta: [
      { title: "Live Exercise Session | ASAN PHYSIO" },
      { name: "description", content: "Camera-based exercise session with live skeleton, joint angles and form feedback." },
      { property: "og:title", content: "Live Exercise Session | ASAN PHYSIO" },
      { property: "og:description", content: "Camera-based exercise session with live skeleton, joint angles and form feedback." },
    ],
  }),
  component: SessionPage,
});

const CONNECTIONS: [number, number][] = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24],
  [23, 25], [25, 27], [24, 26], [26, 28], [27, 31], [28, 32], [15, 19], [16, 20],
];

type Landmark = { x: number; y: number; visibility?: number };
type Report = { exercise: string; reps: number; good: number; accuracy: number; best: number; duration: number };

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "gray";
}

function SessionPage() {
  const [exercise, setExercise] = useState<Exercise>(EXERCISES[0]!);
  const [status, setStatus] = useState<"idle" | "loading" | "running" | "error">("idle");
  const [error, setError] = useState("");
  const [angle, setAngle] = useState<number | null>(null);
  const [rep, setRep] = useState<RepState>(initialRepState(EXERCISES[0]!));
  const [reports, setReports] = useState<Report[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number>(0);
  const repRef = useRef<RepState>(rep);
  const exRef = useRef(exercise);
  const historyRef = useRef<number[]>([]);
  const startRef = useRef(0);
  const smoothRef = useRef<number | null>(null);

  useEffect(() => () => stop(), []);

  function pick(ex: Exercise) {
    if (status === "running") return;
    setExercise(ex);
    exRef.current = ex;
    const s = initialRepState(ex);
    repRef.current = s;
    setRep(s);
  }

  function stop() {
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  async function start() {
    setStatus("loading");
    setError("");
    try {
      // 1) Ask for the camera FIRST, directly from the click, before any slow loading.
      if (!window.isSecureContext) throw Object.assign(new Error("Camera needs an HTTPS page."), { name: "InsecureContextError" });
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error("navigator.mediaDevices.getUserMedia is not available in this browser/frame."), { name: "NotSupportedError" });
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 960 }, height: { ideal: 720 } }, audio: false });
      } catch (first) {
        if (first instanceof Error && (first.name === "NotFoundError" || first.name === "OverconstrainedError")) {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } else throw first;
      }
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw Object.assign(new Error("Video element is not mounted."), { name: "VideoElementError" });
      video.srcObject = stream;
      video.muted = true;
      await video.play();

      // 2) Then load MediaPipe Pose.
      const vision = await import("@mediapipe/tasks-vision");
      const fileset = await vision.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm",
      );
      const landmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numPoses: 1,
      });

      const s = initialRepState(exRef.current);
      repRef.current = s;
      setRep(s);
      historyRef.current = [];
      smoothRef.current = null;
      startRef.current = performance.now();
      setStatus("running");

      const colors = { bone: cssVar("--sage"), joint: cssVar("--primary-foreground"), hot: cssVar("--success"), bad: cssVar("--destructive") };
      let lastVideoTime = -1;
      let frame = 0;

      const loop = () => {
        const canvas = canvasRef.current;
        if (!canvas || !streamRef.current) return;
        if (video.currentTime !== lastVideoTime && video.videoWidth) {
          lastVideoTime = video.currentTime;
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext("2d")!;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const res = landmarker.detectForVideo(video, performance.now());
          const lm = res.landmarks[0] as Landmark[] | undefined;
          if (lm) {
            const ex = exRef.current;
            const vis = (ids: number[]) => ids.reduce((a, i) => a + (lm[i]?.visibility ?? 0), 0);
            const side = vis(ex.joints.left) >= vis(ex.joints.right) ? ex.joints.left : ex.joints.right;
            const W = canvas.width, H = canvas.height;
            const P = (i: number) => ({ x: lm[i]!.x * W, y: lm[i]!.y * H });

            ctx.lineWidth = 4;
            ctx.strokeStyle = colors.bone;
            for (const [a, b] of CONNECTIONS) {
              if ((lm[a]?.visibility ?? 0) < 0.4 || (lm[b]?.visibility ?? 0) < 0.4) continue;
              ctx.beginPath(); ctx.moveTo(P(a).x, P(a).y); ctx.lineTo(P(b).x, P(b).y); ctx.stroke();
            }
            for (const i of new Set(CONNECTIONS.flat())) {
              if ((lm[i]?.visibility ?? 0) < 0.4) continue;
              ctx.fillStyle = colors.joint;
              ctx.beginPath(); ctx.arc(P(i).x, P(i).y, 5, 0, Math.PI * 2); ctx.fill();
            }

            const [a, b, c] = side;
            if (vis(side) / 3 > 0.5) {
              const raw = angleAt(P(a), P(b), P(c));
              const sm = smoothRef.current == null ? raw : smoothRef.current * 0.6 + raw * 0.4;
              smoothRef.current = sm;
              const next = stepRep(ex, repRef.current, sm);
              repRef.current = next;
              const reached = ex.direction === "decrease" ? sm <= ex.targetAngle + 5 : sm >= ex.targetAngle - 5;
              ctx.lineWidth = 7;
              ctx.strokeStyle = reached ? colors.hot : colors.bad;
              ctx.beginPath(); ctx.moveTo(P(a).x, P(a).y); ctx.lineTo(P(b).x, P(b).y); ctx.lineTo(P(c).x, P(c).y); ctx.stroke();
              ctx.save();
              ctx.translate(P(b).x, P(b).y); ctx.scale(-1, 1);
              ctx.font = "bold 28px DM Sans, sans-serif"; ctx.fillStyle = colors.joint;
              ctx.fillText(`${Math.round(sm)}°`, 12, -12);
              ctx.restore();
              historyRef.current.push(sm);
              if (historyRef.current.length > 240) historyRef.current.shift();
              if (frame++ % 4 === 0) { setAngle(sm); setRep(next); drawChart(); }
            }
          }
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      loop();
    } catch (e) {
      stop();
      setStatus("error");
      const name = e instanceof Error ? e.name : "Error";
      const msg = e instanceof Error ? e.message : String(e);
      const inFrame = window.self !== window.top;
      const hint = name === "NotFoundError" ? " — Chrome can't see any camera on this device. Check a webcam is plugged in/enabled, not used by another app, and allowed in Windows Settings → Privacy → Camera." : "";
      setError(`${name}: ${msg}${hint}${inFrame && (name === "NotAllowedError" || name === "NotSupportedError") ? " — this page is inside a frame that may block the camera; open it in its own tab." : ""}`);
    }
  }

  function drawChart() {
    const cv = chartRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const W = (cv.width = cv.clientWidth * 2), H = (cv.height = cv.clientHeight * 2);
    ctx.clearRect(0, 0, W, H);
    const y = (deg: number) => H - (deg / 180) * H;
    const ex = exRef.current;
    ctx.strokeStyle = cssVar("--border"); ctx.lineWidth = 1;
    for (const d of [0, 45, 90, 135, 180]) { ctx.beginPath(); ctx.moveTo(0, y(d)); ctx.lineTo(W, y(d)); ctx.stroke(); }
    ctx.setLineDash([10, 8]); ctx.strokeStyle = cssVar("--success"); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, y(ex.targetAngle)); ctx.lineTo(W, y(ex.targetAngle)); ctx.stroke();
    ctx.setLineDash([]);
    const h = historyRef.current;
    ctx.strokeStyle = cssVar("--primary"); ctx.lineWidth = 4; ctx.beginPath();
    h.forEach((v, i) => { const px = (i / 239) * W; i ? ctx.lineTo(px, y(v)) : ctx.moveTo(px, y(v)); });
    ctx.stroke();
    ctx.fillStyle = cssVar("--muted-foreground"); ctx.font = "20px DM Sans, sans-serif";
    for (const d of [45, 90, 135]) ctx.fillText(`${d}°`, 6, y(d) - 6);
  }

  function finish() {
    const s = repRef.current;
    stop();
    setStatus("idle");
    if (s.reps > 0) {
      setReports((r) => [{
        exercise: exRef.current.name, reps: s.reps, good: s.goodReps,
        accuracy: Math.round((s.goodReps / s.reps) * 100), best: Math.round(s.best),
        duration: Math.round((performance.now() - startRef.current) / 1000),
      }, ...r]);
    }
  }

  const progress = Math.min(100, (rep.reps / exercise.targetReps) * 100);
  const accuracy = rep.reps ? Math.round((rep.goodReps / rep.reps) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b border-border bg-card px-[6%] py-4">
        <Link to="/" className="font-display text-2xl font-bold tracking-wide text-deep">ASAN PHYSIO<span className="text-sage">.</span></Link>
        <span className="text-[11px] font-bold tracking-[0.2em] text-sage">DEMO EXERCISE SESSION</span>
      </header>

      <main className="mx-auto w-[min(1200px,92%)] py-10">
        <p className="text-[11px] font-bold tracking-[0.2em] text-sage">MY EXERCISE PLAN</p>
        <h1 className="mt-2 text-4xl font-semibold text-deep md:text-5xl">Live Movement Coach</h1>
        <p className="mt-2 text-muted-foreground">Pick an exercise, start the camera and we'll track your skeleton, measure your joint angle and score every rep.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {EXERCISES.map((ex) => (
            <button key={ex.id} onClick={() => pick(ex)} disabled={status === "running"}
              className={`rounded-lg border p-5 text-left transition ${ex.id === exercise.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-sage"} disabled:cursor-not-allowed`}>
              <h3 className="text-xl">{ex.name}</h3>
              <p className={`mt-1 text-sm ${ex.id === exercise.id ? "opacity-85" : "text-muted-foreground"}`}>{ex.description}</p>
              <p className="mt-3 text-xs font-bold tracking-wider">TARGET: {ex.targetReps} REPS · {ex.jointLabel.toUpperCase()} {ex.direction === "decrease" ? "≤" : "≥"} {ex.targetAngle}°</p>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-deep">
            <video ref={videoRef} playsInline muted className="absolute inset-0 h-full w-full -scale-x-100 object-cover" />
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full -scale-x-100 object-cover" />
            {status !== "running" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-primary-foreground">
                <p className="font-display text-2xl">{status === "loading" ? "Starting camera & loading body tracker…" : `Ready for ${exercise.name}?`}</p>
                {status === "error" && <p className="max-w-sm text-sm opacity-90">{error}</p>}
                {status !== "loading" && (
                  <button onClick={start} className="rounded bg-sage px-7 py-3 text-xs font-bold tracking-widest text-accent-foreground hover:bg-primary">START CAMERA SESSION</button>
                )}
                <p className="text-xs opacity-70">Stand 2–3 m from the camera with your whole body in view.</p>
              </div>
            )}
            {status === "running" && (
              <div className="absolute inset-x-0 bottom-0 bg-deep/80 p-4 text-center text-primary-foreground">{rep.lastFeedback}</div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-3 gap-3">
              <Stat label={`${exercise.jointLabel} angle`} value={angle == null || status !== "running" ? "—" : `${Math.round(angle)}°`} />
              <Stat label="Reps" value={`${rep.reps}/${exercise.targetReps}`} />
              <Stat label="Accuracy" value={rep.reps ? `${accuracy}%` : "—"} />
            </div>
            <div className="h-2 overflow-hidden rounded bg-muted"><div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} /></div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold tracking-[0.2em] text-sage">ANGLE OVER TIME</p>
                <p className="text-xs text-muted-foreground">dashed = target {exercise.targetAngle}°</p>
              </div>
              <canvas ref={chartRef} className="mt-2 h-44 w-full" />
            </div>
            <div className="rounded-lg border border-border bg-card p-4 text-sm">
              <p className="text-muted-foreground">Good reps: <b className="text-deep">{rep.goodReps}</b> · Best angle: <b className="text-deep">{Math.round(rep.best)}°</b></p>
            </div>
            {status === "running" && (
              <button onClick={finish} className="rounded bg-primary py-3 text-xs font-bold tracking-widest text-primary-foreground hover:bg-deep">FINISH & SAVE REPORT</button>
            )}
          </div>
        </div>

        <section className="mt-12">
          <p className="text-[11px] font-bold tracking-[0.2em] text-sage">SESSION REPORTS</p>
          <h2 className="mt-1 text-3xl text-deep">Ready to send to your doctor</h2>
          <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="text-[11px] tracking-wider text-sage">
                <tr>{["EXERCISE", "REPS", "GOOD REPS", "ACCURACY", "BEST ANGLE", "DURATION"].map((h) => <th key={h} className="border-b border-border px-4 py-3">{h}</th>)}</tr>
              </thead>
              <tbody>
                {reports.length === 0 ? (
                  <tr><td colSpan={6} className="px-4 py-4 text-muted-foreground">Finish a session to see its report here.</td></tr>
                ) : reports.map((r, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-semibold">{r.exercise}</td><td className="px-4 py-3">{r.reps}</td><td className="px-4 py-3">{r.good}</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">{r.accuracy}%</span></td>
                    <td className="px-4 py-3">{r.best}°</td><td className="px-4 py-3">{r.duration}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <span className="block text-[11px] text-muted-foreground">{label}</span>
      <strong className="mt-1 block font-display text-2xl text-primary">{value}</strong>
    </div>
  );
}
