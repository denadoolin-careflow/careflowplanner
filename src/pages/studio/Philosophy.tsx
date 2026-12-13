import { Link } from "react-router-dom";
import { useState } from "react";
import { phases, type PhaseKey } from "@/components/studio/data/rhythm";
import { petals } from "@/components/studio/data/petals";
import { PhaseIcon, PetalIcon, phaseVar } from "@/components/studio/icons";
import { PhilosophyMenu, Section } from "@/components/studio/bits";
import { PetalLogo } from "@/components/studio/Brand";
import { CircleBand } from "@/components/studio/CircleBand";

const overviewOrder = ["coordinate", "currency", "create", "cook", "care", "cycle", "connect", "cosmic", "clean"];

export default function Philosophy() {
  const [tab, setTab] = useState<PhaseKey>("plan");
  const active = phases.find((p) => p.key === tab)!;
  return (
    <>
      <PhilosophyMenu />
      <section className="container-site mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow">OUR PHILOSOPHY</p>
          <h1 className="mt-3 text-[44px] md:text-[60px]">Care is a rhythm, not a race</h1>
          <p className="mt-5 text-lg">CareFlow Studio began at a kitchen table, with a mom holding the whole family's calendar in her head. Productivity tools asked her to do more. She wanted something that asked what she could set down.</p>
          <p className="mt-4 text-lg">So we built a gentler way to plan: four phases that follow the moon, nine areas of home life, and permission to rest.</p>
        </div>
        <div className="glass flex flex-col items-center p-10 text-center">
          <PetalLogo className="size-48" />
          <p className="mt-6 font-display text-2xl italic text-studio-plum">You're allowed to be cared for too.</p>
        </div>
      </section>

      <Section>
        <div className="night p-8 text-center md:p-14">
          <p className="eyebrow !text-studio-gold">OUR MISSION</p>
          <p className="mx-auto mt-4 max-w-3xl font-display text-2xl italic leading-snug md:text-3xl">To help caregivers and busy moms carry less, plan with the moon, and make room for their own care, one phase at a time.</p>
        </div>
      </Section>

      <Section>
        <p className="eyebrow">THE CARE RHYTHM</p>
        <h2 className="mt-2 text-4xl md:text-[44px]">The four-phase philosophy</h2>
        <div role="tablist" aria-label="Phases" className="mt-6 flex flex-wrap gap-2">
          {phases.map((p) => (
            <button key={p.key} role="tab" id={`tab-${p.key}`} aria-selected={tab === p.key} aria-controls="phase-panel" onClick={() => setTab(p.key)}
              className="pill !min-h-11 border" style={tab === p.key ? { backgroundColor: phaseVar(p.key), color: "var(--cream)", borderColor: "transparent" } : { color: phaseVar(p.key), borderColor: phaseVar(p.key) }}>
              {p.name}
            </button>
          ))}
        </div>
        <div id="phase-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="glass mt-5 grid gap-6 border-l-8 p-8 md:grid-cols-[auto_1fr]" style={{ borderLeftColor: phaseVar(tab) }}>
          <PhaseIcon phase={tab} className="size-16" />
          <div>
            <h3 className="text-3xl" style={{ color: phaseVar(tab) }}>{active.name}</h3>
            <p className="text-sm font-bold text-muted-foreground">{active.when}</p>
            <p className="mt-3 text-lg">{active.overviewBody}</p>
            <p className="eyebrow mt-5">Try this</p>
            <ul className="mt-2 flex flex-wrap gap-2">{active.overviewTry.map((t) => <li key={t} className="rounded-full bg-studio-cream px-4 py-2 text-sm font-bold text-studio-plum">{t}</li>)}</ul>
          </div>
        </div>
        <p className="mt-4 text-center text-muted-foreground">The moon is a suggestion, not a rule. Follow your own cycle, your family's season, or simply this week.</p>
      </Section>

      <Section>
        <p className="eyebrow">THE CARE PETALS</p>
        <h2 className="mt-2 text-4xl md:text-[44px]">Nine areas of home life</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {overviewOrder.map((k) => {
            const p = petals.find((x) => x.key === k)!;
            return (
              <Link key={k} to={`/philosophy/care-petals#${k}`} className="glass flex items-center gap-4 p-5 hover:-translate-y-0.5 transition-transform">
                <PetalIcon petal={p.key} />
                <div className="min-w-0"><p className="font-display text-xl text-studio-plum">{p.name}</p><p className="text-sm text-muted-foreground">{p.line}</p></div>
              </Link>
            );
          })}
        </div>
      </Section>

      <CircleBand title="Plan the next moon with us" body="A letter at each new moon: the moonscape, three gentle prompts, and first word when the 2027 planner opens." />
    </>
  );
}
