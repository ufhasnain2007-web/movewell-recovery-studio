import { createFileRoute, Link } from "@tanstack/react-router";

const HERO = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85";
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ASAN PHYSIO | Physiotherapy & Rehabilitation" },
      { name: "description", content: "Personalised physiotherapy and rehabilitation with live camera exercise coaching." },
      { property: "og:title", content: "ASAN PHYSIO | Physiotherapy & Rehabilitation" },
      { property: "og:description", content: "Personalised physiotherapy and rehabilitation with live camera exercise coaching." },
      { property: "og:image", content: HERO },
      { name: "twitter:image", content: HERO },
    ],
  }),
  component: Index,
});

const services = [
  ["photo-1576091160550-2173dba999ef", "Physical Therapy", "Support for improving movement, strength and everyday physical function."],
  ["photo-1518611012118-696072aa579a", "Exercise Rehabilitation", "Guided exercise activities to help improve mobility and physical performance."],
  ["photo-1519823551278-64ac92734fb1", "Pain Management", "Supportive care focused on managing discomfort and improving daily movement."],
  ["photo-1544367567-0f2fcb009e0b", "Mobility & Flexibility", "Activities that support flexibility, balance and comfortable movement."],
];

const label = "text-[11px] font-semibold tracking-[0.25em] text-primary";
const btn = "inline-block rounded-sm bg-sage px-7 py-4 text-xs tracking-widest text-accent-foreground transition hover:bg-primary";

function Index() {
  return (
    <div>
      <header className="flex flex-wrap items-center justify-between gap-4 px-[7%] py-5">
        <a href="#home" className="font-display text-[27px] font-bold tracking-wide text-deep">
          ASAN PHYSIO<span className="text-primary">.</span>
          <small className="block font-sans text-[9px] font-medium tracking-[0.3em] text-muted-foreground">PHYSIOTHERAPY & REHABILITATION</small>
        </a>
        <nav className="flex flex-wrap items-center gap-6 text-[13px] text-muted-foreground">
          {["home", "about", "services", "rehabilitation", "contact"].map((s) => (
            <a key={s} href={`#${s}`} className="capitalize hover:font-bold hover:text-primary">{s}</a>
          ))}
          <Link to="/session" className="rounded bg-primary px-6 py-3 text-xs tracking-widest text-primary-foreground hover:bg-deep">START SESSION</Link>
        </nav>
      </header>

      <section id="home" className="flex min-h-[570px] items-center bg-cover bg-center px-[8%] py-16 text-primary-foreground"
        style={{ backgroundImage: `linear-gradient(90deg, oklch(0.25 0.03 140 / .84), oklch(0.25 0.03 140 / .43), oklch(0.25 0.03 140 / .12)), url(${HERO})` }}>
        <div className="max-w-[650px]">
          <p className="mb-6 text-[11px] tracking-[0.35em] opacity-85">WELCOME TO ASAN PHYSIO</p>
          <h1 className="mb-6 text-[clamp(42px,6vw,70px)] font-medium leading-tight">Your Journey To<br /><span className="text-sand">Better Movement</span><br />Starts Here.</h1>
          <p className="mb-9 max-w-[490px] text-sm leading-loose opacity-90">Discover personalised physiotherapy and rehabilitation care designed to help you recover, regain strength and enjoy a healthier, more active life.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/session" className={btn}>TRY A LIVE SESSION</Link>
            <a href="#services" className="inline-block rounded-sm border border-primary-foreground px-7 py-[15px] text-xs tracking-widest hover:bg-primary-foreground hover:text-deep">EXPLORE SERVICES</a>
          </div>
        </div>
      </section>

      <section id="about" className="grid items-center gap-16 px-[8%] py-24 md:grid-cols-2">
        <div className="grid grid-cols-2 items-center gap-3.5">
          <img src={u("photo-1571019613454-1cb2f99b2d8b")} alt="Physical therapy exercise" className="h-[280px] w-full rounded object-cover" />
          <img src={u("photo-1544367567-0f2fcb009e0b")} alt="Rehabilitation and movement" className="mt-10 h-[280px] w-full rounded object-cover" />
        </div>
        <div>
          <p className={label}>ABOUT ASAN PHYSIO</p>
          <h2 className="my-5 text-4xl font-medium leading-tight text-deep md:text-[43px]">Helping You Move With Confidence.</h2>
          <p className="mb-7 text-sm leading-loose text-muted-foreground">At ASAN PHYSIO, we believe that better movement creates a better quality of life. Our platform brings physiotherapy and rehabilitation support together in one convenient place.</p>
          <a href="#services" className="border-b border-primary pb-1.5 text-[13px] font-bold text-primary">DISCOVER MORE →</a>
        </div>
      </section>

      <section id="services" className="bg-secondary px-[8%] py-24 text-center">
        <p className={label}>WHAT WE OFFER</p>
        <h2 className="my-4 text-4xl font-medium text-deep md:text-[43px]">Care Designed Around You</h2>
        <p className="mx-auto mb-11 max-w-[560px] text-sm text-muted-foreground">Explore different areas of physiotherapy and rehabilitation designed to support your recovery journey.</p>
        <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([img, t, d]) => (
            <div key={t} className="overflow-hidden rounded bg-card pb-6 transition hover:-translate-y-1.5 hover:shadow-xl">
              <img src={u(img!)} alt={t} className="h-[190px] w-full object-cover" />
              <h3 className="mx-4 mb-2 mt-5 text-xl text-deep">{t}</h3>
              <p className="mx-4 text-xs leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="rehabilitation" className="grid bg-deep text-primary-foreground md:grid-cols-2">
        <div className="min-h-[470px] bg-cover bg-center" style={{ backgroundImage: `url(${u("photo-1519823551278-64ac92734fb1")})` }} />
        <div className="flex flex-col justify-center px-[12%] py-20">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-sand">YOUR RECOVERY JOURNEY</p>
          <h2 className="my-5 text-4xl font-medium leading-tight md:text-[43px]">Small Steps. Stronger Movement.</h2>
          <p className="mb-8 text-[13px] leading-loose opacity-85">Turn on your camera and our movement coach tracks your skeleton, measures your joint angles and scores each rep in real time.</p>
          <Link to="/session" className={`${btn} self-start`}>START DEMO SESSION</Link>
        </div>
      </section>

      <section className="px-[8%] py-24 text-center">
        <p className={label}>THE ASAN PHYSIO APPROACH</p>
        <h2 className="mt-4 text-4xl font-medium text-deep md:text-[43px]">Making Recovery Easier</h2>
        <div className="mt-11 grid gap-9 md:grid-cols-3">
          {[["01", "Easy Access", "Access your exercise instructions and rehabilitation information in one place."],
            ["02", "Live Form Feedback", "Camera tracking measures your angles and tells you how to improve each rep."],
            ["03", "Doctor Support", "Session reports keep your care team informed about your progress."]].map(([n, t, d]) => (
            <div key={n} className="p-6">
              <div className="mb-4 font-display text-4xl text-sage">{n}</div>
              <h3 className="mb-3 text-[22px]">{t}</h3>
              <p className="text-[13px] leading-loose text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="bg-secondary px-[8%] py-20 text-center">
        <p className={label}>BEGIN YOUR JOURNEY</p>
        <h2 className="my-4 text-4xl text-deep md:text-[42px]">Take the First Step Towards Better Movement.</h2>
        <p className="mb-8 text-sm text-muted-foreground">Your journey towards a more active lifestyle starts here.</p>
        <Link to="/session" className={btn}>GET STARTED TODAY</Link>
      </section>

      <footer className="bg-deep px-[8%] pb-6 pt-14 text-primary-foreground">
        <div className="mb-11 grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div><h3 className="mb-4 text-2xl">ASAN PHYSIO.</h3><p className="text-xs leading-loose opacity-75">Physiotherapy and rehabilitation support designed to make movement easier and recovery more accessible.</p></div>
          <div className="flex flex-col text-xs leading-loose opacity-80"><h4 className="mb-3 font-bold tracking-widest">QUICK LINKS</h4><a href="#home">Home</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></div>
          <div className="flex flex-col text-xs leading-loose opacity-80"><h4 className="mb-3 font-bold tracking-widest">PORTAL</h4><Link to="/session">Exercise Session</Link><a href="#rehabilitation">Rehabilitation</a></div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-5 text-center text-[11px] opacity-70">© 2026 ASAN PHYSIO. All Rights Reserved.</div>
      </footer>
    </div>
  );
}
