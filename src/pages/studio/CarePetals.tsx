import { petals, deepOrder, tableOrder, petalByKey, type PetalKey } from "@/components/studio/data/petals";
import { phases } from "@/components/studio/data/rhythm";
import { PetalIcon, petalColor, phaseVar } from "@/components/studio/icons";
import { PhilosophyMenu, Section } from "@/components/studio/bits";
import { PetalCheckIn } from "@/components/studio/PetalCheckIn";

const homePetals = [
  { phase: "plan", petals: "Coordinate, Currency", why: "Calendars and money are easiest to sort when you're looking ahead" },
  { phase: "grow", petals: "Create, Cook", why: "Making and feeding take the doing energy of the waxing moon" },
  { phase: "care", petals: "Care, Connect, Cycle", why: "The full moon turns us toward people, bodies and rest" },
  { phase: "letgo", petals: "Clean, Cosmic", why: "Clearing space and reflecting make room for the next moon" },
] as const;
const signs = [
  { el: "Earth", signs: "Taurus · Virgo · Capricorn", lean: "Cook · Clean · Currency · Coordinate" },
  { el: "Water", signs: "Cancer · Scorpio · Pisces", lean: "Care · Cosmic · rest and clearing" },
  { el: "Fire", signs: "Aries · Leo · Sagittarius", lean: "Create · Connect · Cycle (movement and play)" },
  { el: "Air", signs: "Gemini · Libra · Aquarius", lean: "Coordinate · Connect · big-picture planning" },
];
const gridOrder: PetalKey[] = ["coordinate", "currency", "create", "cook", "care", "cycle", "connect", "cosmic", "clean"];

export default function CarePetals() {
  return (
    <>
      <PhilosophyMenu />
      <section className="container-site mt-12">
        <p className="eyebrow">THE CARE PETALS</p>
        <h1 className="mt-3 text-[44px] md:text-[60px]">Nine areas of home life, one flower</h1>
        <p className="mt-5 max-w-3xl text-lg">The mental load is really nine kinds of work. Naming them helps you see what you carry, share it, and notice which petal needs water this moon.</p>
        <p className="mt-3 max-w-3xl text-lg">Every task, event and meal in CareFlow belongs to a petal, and each petal keeps its own color and icon everywhere.</p>
      </section>

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gridOrder.map((k) => {
            const p = petalByKey(k);
            return (
              <a key={k} href={`#${k}`} className="glass block p-6 transition-transform hover:-translate-y-1" style={{ borderTop: `4px solid ${petalColor(k)}` }}>
                <PetalIcon petal={k} />
                <h2 className="mt-4 text-2xl">{p.name}</h2>
                <p className="text-sm font-bold text-muted-foreground">{p.line}</p>
                <p className="eyebrow mt-4">Looks like</p>
                <ul className="mt-1 space-y-1 text-[15px]">{p.looksLike.map((l) => <li key={l}>{l}</li>)}</ul>
                <span className="mt-4 inline-block text-sm font-bold" style={{ color: petalColor(k) }}>Go deeper →</span>
              </a>
            );
          })}
        </div>
      </Section>

      <Section>
        <div className="glass p-8 md:p-12">
          <p className="eyebrow">CARE PETAL CHECK-IN</p>
          <h2 className="mt-2 text-4xl">Which petal needs water?</h2>
          <p className="mt-3 max-w-2xl">Rate each petal as it is now and how you'd like it to feel. CareFlow turns the gaps into gentle nudges for your plans.</p>
          <PetalCheckIn />
        </div>
      </Section>

      {deepOrder.map((k) => {
        const p = petalByKey(k);
        return (
          <Section key={k} id={k} className="scroll-mt-28">
            <article className="glass p-8 md:p-12" style={{ borderLeft: `8px solid ${petalColor(k)}` }}>
              <div className="flex items-center gap-4"><PetalIcon petal={k} className="size-14" /><div className="min-w-0"><p className="eyebrow" style={{ color: petalColor(k) }}>CARE PETAL · HOME PHASE: {p.homePhase}</p><h2 className="mt-1 text-3xl">{p.title}</h2></div></div>
              <p className="mt-5 max-w-3xl text-lg">{p.body}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <p><strong>When it needs water:</strong> {p.needsWater}</p>
                <p><strong>When it's thriving:</strong> {p.thriving}</p>
                <p className="rounded-3xl p-5" style={{ backgroundColor: `color-mix(in oklab, ${petalColor(k)} 12%, transparent)` }}><strong>One small step:</strong> {p.step}</p>
                <p><strong>Journal prompt:</strong> <em>{p.prompt}</em></p>
              </div>
              <p className="mt-4 text-muted-foreground"><strong>In CareFlow:</strong> {p.inApp}</p>
            </article>
          </Section>
        );
      })}

      <Section>
        <h2 className="text-4xl md:text-[44px]">Petals and phases together</h2>
        <p className="mt-3 text-lg">The phases say <em>when</em>; the petals say <em>what</em>. Together they turn the moon into a plan you can actually use.</p>
        <h3 className="mt-10 text-2xl">Each phase's home petals</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {homePetals.map((h) => {
            const ph = phases.find((x) => x.key === h.phase)!;
            return (
              <div key={h.phase} className="glass p-6" style={{ borderTop: `4px solid ${phaseVar(h.phase)}` }}>
                <p className="font-display text-xl" style={{ color: phaseVar(h.phase) }}>{ph.name}</p>
                <p className="font-bold text-studio-plum">{h.petals}</p>
                <p className="mt-1 text-muted-foreground">{h.why}</p>
              </div>
            );
          })}
        </div>
        <h3 className="mt-12 text-2xl">The moon-sign guide</h3>
        <p className="mt-2 text-muted-foreground">The moon changes sign every two to three days. Each sign gives a gentle nudge toward certain petals.</p>
        <div className="glass mt-4 overflow-x-auto p-2">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead><tr className="text-studio-plum"><th className="p-4">Element</th><th className="p-4">Moon signs</th><th className="p-4">Lean into</th></tr></thead>
            <tbody>{signs.map((s) => <tr key={s.el} className="border-t"><td className="p-4 font-bold">{s.el}</td><td className="p-4">{s.signs}</td><td className="p-4">{s.lean}</td></tr>)}</tbody>
          </table>
        </div>
        <h3 className="mt-12 text-2xl">Every petal, every phase</h3>
        <p className="mt-2 text-muted-foreground">One small prompt for each petal in each phase.</p>
        <div className="glass mt-4 overflow-x-auto p-2">
          <table className="w-full min-w-[880px] text-left text-[14px]">
            <thead><tr><th className="p-3 text-studio-plum">Petal</th>{phases.map((ph) => <th key={ph.key} className="p-3" style={{ color: phaseVar(ph.key) }}>{ph.name}</th>)}</tr></thead>
            <tbody>
              {tableOrder.map((k) => {
                const p = petals.find((x) => x.key === k)!;
                return (
                  <tr key={k} className="border-t">
                    <td className="p-3"><span className="flex items-center gap-2 font-bold text-studio-plum"><PetalIcon petal={k} className="size-7" />{p.name}</span></td>
                    <td className="p-3">{p.prompts.plan}</td><td className="p-3">{p.prompts.grow}</td><td className="p-3">{p.prompts.care}</td><td className="p-3">{p.prompts.letgo}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
