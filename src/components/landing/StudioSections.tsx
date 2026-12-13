import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { lunarRhythmAt } from "@/lib/cosmic/lunar-rhythm";
import petalLogo from "@/assets/brand/careflow-petal-logo.png.asset.json";

/* Sections adapted from the CareFlow Moonlit Studio site. */

type PhaseKey = "plan" | "grow" | "care" | "letgo";
const ph = (k: PhaseKey, v: "" | "-tint" | "-deep" = "") => `hsl(var(--rhythm-${k}${v}))`;

const PHASES: { key: PhaseKey; name: string; when: string; line: string; moon: string; prompt: string }[] = [
  { key: "plan", name: "Plan", when: "New moon to first quarter", line: "Choose what matters this moon. Set one intention and plant it.", moon: "🌑", prompt: "Plant one intention. Let the rest wait." },
  { key: "grow", name: "Grow", when: "First quarter to full moon", line: "Build, make and water. Take small steps while your energy rises.", moon: "🌓", prompt: "Small, steady steps. Progress counts." },
  { key: "care", name: "Care", when: "Full moon to last quarter", line: "Tend your people, your home and yourself. Rest counts.", moon: "🌕", prompt: "Tend your people, and yourself." },
  { key: "letgo", name: "Let go", when: "Last quarter to new moon", line: "Prune, release and reset. Make room before the next moon.", moon: "🌗", prompt: "Set one thing down. Make room." },
];

const PETALS: { name: string; line: string; phase: PhaseKey }[] = [
  { name: "Coordinate", line: "Calendars, schedules, logistics", phase: "plan" },
  { name: "Currency", line: "Money, budgets, bills", phase: "plan" },
  { name: "Create", line: "Making, crafts, writing", phase: "grow" },
  { name: "Cook", line: "Meals, groceries, kitchen", phase: "grow" },
  { name: "Care", line: "Health, rest, tending people", phase: "care" },
  { name: "Cycle", line: "Body and seasonal rhythms", phase: "care" },
  { name: "Connect", line: "Family, friends, community", phase: "care" },
  { name: "Cosmic", line: "Moon, astrology, reflection", phase: "letgo" },
  { name: "Clean", line: "Home resets, tidying, laundry", phase: "letgo" },
];

const OFFERINGS = [
  { title: "The CareFlow app", line: "Your calendar, Care Petals, moon map and planner in one calm place.", link: "Open the app", to: "/auth" },
  { title: "2027 Digital Planner", line: "Hyperlinked for your tablet, March 2027 to February 2028, with zodiac seasons.", link: "See inside", to: "/shop" },
  { title: "Guides & printables", line: "The Lunar Guide, Moonscape workbooks and a free starter kit.", link: "Browse guides", to: "/shop" },
  { title: "CareFlow tarot", line: "78 Sunlit Arch cards, a suit for each phase of the Care Rhythm.", link: "Meet the deck", to: "/shop" },
];

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`text-xs font-bold uppercase tracking-[0.28em] text-primary ${className}`}>{children}</p>
);

function currentPhase(): PhaseKey {
  try { return lunarRhythmAt(new Date()) as PhaseKey; } catch { return "plan"; }
}

export function StudioHero() {
  const p = PHASES.find((x) => x.key === currentPhase()) ?? PHASES[0];
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-6 pt-12 md:pt-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div>
        <img src={petalLogo.url} alt="CareFlow petal logo" width={96} height={96} className="mb-4 h-20 w-20 sm:h-24 sm:w-24" />
        <Eyebrow>Plan · Grow · Care · Let go</Eyebrow>
        <h1 className="mt-4 font-display text-[40px] leading-[1.05] text-foreground sm:text-[56px] lg:text-[64px]">
          You're allowed to be cared for too.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          Planners, guides and an app for caregivers and busy moms who carry the mental load. Plan your home life in rhythm with the moon: plan, grow, care, let go.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/auth" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-sm transition hover:brightness-110">
            Open the CareFlow app <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/shop" className="inline-flex min-h-11 items-center rounded-full border border-border bg-card/70 px-6 font-semibold text-foreground transition hover:bg-card">
            Shop the 2027 planner
          </Link>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-b-3xl rounded-t-[999px] border border-border/60 bg-card/80 p-10 pt-20 text-center shadow-sm"
        style={{ background: `linear-gradient(180deg, ${ph(p.key, "-tint")}, hsl(var(--card)))` }}>
        <div className="text-6xl" aria-hidden>{p.moon}</div>
        <Eyebrow className="mt-6 !text-muted-foreground">This phase</Eyebrow>
        <p className="mt-1 font-display text-5xl" style={{ color: ph(p.key, "-deep") }}>{p.name}</p>
        <p className="mt-3 text-lg text-foreground">{p.prompt}</p>
      </div>
    </section>
  );
}

export function StudioMission() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-3xl border border-border/60 bg-card/80 p-8 text-center md:p-14">
        <Eyebrow>Our mission</Eyebrow>
        <p className="mx-auto mt-4 max-w-3xl font-display text-2xl italic leading-snug text-foreground md:text-3xl">
          We help the people who hold everything together plan with a gentler rhythm, so care flows back to them too.
        </p>
      </div>
    </section>
  );
}

export function StudioRhythm() {
  return (
    <section id="phases" className="mx-auto max-w-6xl px-6 py-12">
      <Eyebrow>The Care Rhythm</Eyebrow>
      <h2 className="mt-2 font-display text-4xl text-foreground md:text-[44px]">Four phases, one gentle cycle</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PHASES.map((p) => (
          <article key={p.key} className="rounded-3xl border border-t-4 border-border/60 bg-card/80 p-6" style={{ borderTopColor: ph(p.key) }}>
            <span className="grid h-12 w-12 place-items-center rounded-full text-2xl" style={{ background: ph(p.key, "-tint") }} aria-hidden>{p.moon}</span>
            <h3 className="mt-4 font-display text-2xl" style={{ color: ph(p.key, "-deep") }}>{p.name}</h3>
            <p className="text-sm font-bold text-muted-foreground">{p.when}</p>
            <p className="mt-3 text-foreground">{p.line}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function StudioPetals() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-12">
      <Eyebrow>The Care Petals</Eyebrow>
      <h2 className="mt-2 font-display text-4xl text-foreground md:text-[44px]">Nine petals of a full life</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">Everything you carry, gently sorted. Each petal has a home phase where it's easiest to tend.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PETALS.map((p) => (
          <div key={p.name} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-card/80 p-4">
            <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: ph(p.phase) }} aria-hidden />
            <div className="min-w-0">
              <p className="font-display text-xl text-foreground">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.line}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StudioOfferings() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="font-display text-4xl text-foreground md:text-[44px]">What we make</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {OFFERINGS.map((o) => (
          <Link key={o.title} to={o.to} className="block rounded-3xl border border-border/60 bg-card/80 p-7 transition-transform hover:-translate-y-1">
            <h3 className="font-display text-2xl text-foreground">{o.title}</h3>
            <p className="mt-2 text-muted-foreground">{o.line}</p>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-primary">{o.link} <ArrowRight className="h-4 w-4" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
