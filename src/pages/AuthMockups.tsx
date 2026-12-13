import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import petalLogo from "@/assets/brand/careflow-petal-logo.png.asset.json";
import sealLogo from "@/assets/brand/careflow-seal-logo.png.asset.json";

type Mode = "signin" | "signup";
type Device = "phone" | "desktop";

const PHASES = [
  { id: "plan", label: "Plan" },
  { id: "grow", label: "Grow" },
  { id: "care", label: "Care" },
  { id: "letgo", label: "Let go" },
] as const;

function Petal({ className }: { className?: string }) {
  return <img src={petalLogo.url} alt="CareFlow petal logo" className={cn("object-contain", className)} />;
}
function Seal({ className }: { className?: string }) {
  return <img src={sealLogo.url} alt="" className={cn("rounded-full", className)} />;
}

function Field({ label, type, placeholder, autoComplete }: { label: string; type: string; placeholder?: string; autoComplete?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="h-11 w-full rounded-xl border border-border bg-background px-3 text-base text-foreground outline-none placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function Divider() {
  return (
    <div className="my-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-muted-foreground">
      <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
    </div>
  );
}

function GoogleButton({ className }: { className?: string }) {
  return (
    <button type="button" className={cn("h-11 w-full rounded-xl border border-border/70 bg-background text-sm font-semibold text-foreground hover:bg-muted/40", className)}>
      Continue with Google
    </button>
  );
}

function FinePrint() {
  return (
    <p className="mt-4 text-center text-[11px] leading-relaxed text-muted-foreground">
      By continuing you agree to our <span className="underline underline-offset-2">Terms</span> and{" "}
      <span className="underline underline-offset-2">Privacy Policy</span>.
    </p>
  );
}

/* ---------------------------------------------------------------- A · Petal Hero */

function PetalHero({ mode, device = "desktop" }: { mode: Mode; device?: Device }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-background px-6 py-10">
      <Petal className="size-24" />
      <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
        {mode === "signin" ? "Welcome back" : "Create your account"}
      </p>
      <h1 className="mt-2 text-center font-display text-3xl leading-tight text-foreground">
        {mode === "signin" ? "Sign in to CareFlow" : "Start your CareFlow"}
      </h1>
      <p className="mt-2 max-w-xs text-center text-sm text-muted-foreground">
        Your planner, your care circle, your rhythm — all in one quiet place.
      </p>

      <div className="mt-7 w-full max-w-sm rounded-3xl border border-border/50 bg-card p-6 shadow-cozy">
        <div className="space-y-3">
          {mode === "signup" && <Field label="Your name" type="text" placeholder="What should we call you?" autoComplete="name" />}
          <Field label="Email" type="email" placeholder="you@email.com" autoComplete="email" />
          <Field label="Password" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} />
        </div>

        <button type="button" className="mt-5 h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90">
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>

        {mode === "signin" && (
          <button type="button" className="mt-3 block w-full text-center text-xs text-muted-foreground underline-offset-4 hover:underline">
            Forgot password? Email me a magic link instead
          </button>
        )}

        <Divider />
        <GoogleButton />
        <FinePrint />
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Not ready yet? <span className="font-medium text-foreground underline underline-offset-4">Join the waitlist</span>
      </p>

      <section
        aria-label="CareFlow story and mission"
        className={cn("mt-8 grid w-full gap-4", device === "desktop" ? "max-w-2xl sm:grid-cols-2" : "max-w-sm")}
      >
        <article className="rounded-3xl border border-border/50 bg-card/70 p-5 text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">Our story</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            It started at a kitchen table, between appointments, school forms, meals and medicine. CareFlow grew from
            planning by the moon: a time to choose, a time to build, a time to tend, and a time to let things go.
          </p>
        </article>
        <article className="rounded-3xl border border-border/50 bg-card/70 p-5 text-left">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">Our mission</p>
          <p className="mt-3 font-display text-lg italic leading-snug text-foreground">
            To help caregivers and busy moms carry less, plan with the moon, and make room for their own care, one phase
            at a time.
          </p>
        </article>
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- B · Petal story */

function PetalStory({ mode }: { mode: Mode; device?: Device }) {
  return (
    <div className="grid min-h-full grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="relative overflow-hidden bg-gradient-to-br from-[hsl(var(--rhythm-plan-tint))] via-background to-[hsl(var(--rhythm-care-tint))] p-7">
        <div className="flex items-center gap-3">
          <Petal className="size-12" />
          <span className="font-display text-2xl text-foreground">CareFlow</span>
        </div>
        <p className="mt-8 max-w-xs font-display text-2xl leading-snug text-foreground">
          You're allowed to be cared for too.
        </p>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          We help the people who hold everything together plan with a gentler rhythm, so care flows back to them too.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {PHASES.map((p) => (
            <span
              key={p.id}
              className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
              style={{ background: `hsl(var(--rhythm-${p.id}-tint))`, color: `hsl(var(--rhythm-${p.id}-deep))` }}
            >
              {p.label}
            </span>
          ))}
        </div>

        <Seal className="pointer-events-none absolute -bottom-12 -right-10 size-48 opacity-20" />
      </div>

      <div className="flex flex-col justify-center bg-card px-7 py-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          {mode === "signin" ? "Welcome back" : "Create your account"}
        </p>
        <h1 className="mt-1 font-display text-2xl text-foreground">
          {mode === "signin" ? "Sign in to your planner" : "Start your CareFlow"}
        </h1>

        <div className="mt-6 space-y-3">
          {mode === "signup" && <Field label="Your name" type="text" placeholder="What should we call you?" autoComplete="name" />}
          <Field label="Email" type="email" placeholder="you@email.com" autoComplete="email" />
          <Field label="Password" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} />
        </div>

        <button type="button" className="mt-5 h-11 w-full rounded-xl bg-primary text-sm font-bold text-primary-foreground hover:opacity-90">
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>

        {mode === "signin" && (
          <button type="button" className="mt-3 block w-full text-center text-xs text-muted-foreground underline-offset-4 hover:underline">
            Forgot password? Email me a magic link instead
          </button>
        )}

        <Divider />
        <GoogleButton />
        <FinePrint />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- C · Studio glass */

function StudioGlass({ mode }: { mode: Mode; device?: Device }) {
  return (
    <div className="studio min-h-full">
      <div className="relative flex min-h-full items-center justify-center overflow-hidden bg-studio-cream px-6 py-10">
        <Petal className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />

        <div className="glass relative w-full max-w-sm p-7">
          <div className="flex flex-col items-center text-center">
            <Petal className="size-16" />
            <span className="wordmark-text mt-3 font-display text-2xl">CareFlow</span>
            <p className="mt-1 font-display italic text-studio-plum">You're allowed to be cared for too.</p>
          </div>

          <div className="mt-6 space-y-3">
            {mode === "signup" && <Field label="Your name" type="text" placeholder="What should we call you?" autoComplete="name" />}
            <Field label="Email" type="email" placeholder="you@email.com" autoComplete="email" />
            <Field label="Password" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} />
          </div>

          <button type="button" className="pill pill-primary mt-5 w-full">
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>

          {mode === "signin" && (
            <button type="button" className="mt-3 block w-full text-center text-xs text-studio-plum/70 underline-offset-4 hover:underline">
              Forgot password? Email me a magic link instead
            </button>
          )}

          <Divider />
          <button type="button" className="pill pill-ghost w-full">Continue with Google</button>
          <FinePrint />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- page */

const DESIGNS = [
  {
    id: "a",
    name: "A · Petal Hero",
    blurb: "The petal logo big and centered, then one soft card. Closest to what you have now, just re-branded.",
    Render: PetalHero,
  },
  {
    id: "b",
    name: "B · Petal & Story",
    blurb: "Petal and wordmark beside the mission on wide screens; stacks to a single column on a phone.",
    Render: PetalStory,
  },
  {
    id: "c",
    name: "C · Studio Glass",
    blurb: "A faint petal watermark behind a frosted card, matching the Studio pages.",
    Render: StudioGlass,
  },
] as const;

export default function AuthMockups() {
  const [mode, setMode] = useState<Mode>("signin");
  const [device, setDevice] = useState<Device>("desktop");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <header className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary/70">Mockups</p>
          <h1 className="mt-1 font-display text-4xl">Sign in, with the new CareFlow logo</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Three ways to put the petal and seal logos on the sign-in screen. Nothing here changes your real sign-in page
            — pick one and I'll build it into <span className="font-semibold">/auth</span>.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-border/60 bg-card p-1">
              {(["signin", "signup"] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-bold",
                    mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {m === "signin" ? "Sign in" : "Create account"}
                </button>
              ))}
            </div>
            <div className="inline-flex rounded-full border border-border/60 bg-card p-1">
              {(["desktop", "phone"] as Device[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDevice(d)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold",
                    device === d ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {d === "desktop" ? <Monitor className="size-3.5" /> : <Smartphone className="size-3.5" />}
                  {d === "desktop" ? "Desktop" : "Phone"}
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="space-y-12">
          {DESIGNS.map(({ id, name, blurb, Render }) => (
            <section key={id}>
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h2 className="font-display text-2xl">{name}</h2>
                <p className="max-w-2xl text-sm text-muted-foreground">{blurb}</p>
              </div>
              <div
                className={cn(
                  "mx-auto overflow-hidden rounded-[28px] border border-border/60 bg-card shadow-cozy transition-all",
                  device === "phone" ? "h-[760px] w-[390px]" : "h-[720px] w-full",
                )}
              >
                <div className="h-full overflow-y-auto">
                  <Render mode={mode} device={device} />
                </div>
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-muted-foreground">
          These are previews only — your real sign-in page is unchanged.
        </p>
      </div>
    </div>
  );
}
