import { Link } from "react-router-dom";
import { phases, deepPhases, scaleRows } from "@/components/studio/data/rhythm";
import { PhaseIcon, phaseVar } from "@/components/studio/icons";
import { PhilosophyMenu, Section } from "@/components/studio/bits";

const tint = (v: string, pct = 10) => `color-mix(in oklab, ${v} ${pct}%, transparent)`;

export default function CareRhythm() {
  return (
    <>
      <PhilosophyMenu />
      <section className="container-site mt-12">
        <p className="eyebrow">THE CARE RHYTHM</p>
        <h1 className="mt-3 text-[44px] md:text-[60px]">Plan, grow, care, let go</h1>
        <p className="mt-5 max-w-2xl text-lg">Each moon moves through four phases. Each phase asks one gentle question. Follow the sky, your own cycle, or just this week.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p) => (
            <a key={p.key} href={`#${p.key}`} className="glass flex items-center gap-3 p-5">
              <PhaseIcon phase={p.key} />
              <div><p className="font-display text-xl" style={{ color: phaseVar(p.key) }}>{p.name}</p><p className="text-[15px]">{p.question}</p></div>
            </a>
          ))}
        </div>
      </section>

      {phases.map((p) => (
        <Section key={p.key} id={p.key} className="scroll-mt-28">
          <div className="glass grid gap-6 p-8 md:grid-cols-[auto_1fr] md:p-12" style={{ backgroundColor: tint(phaseVar(p.key), 12), borderTop: `4px solid ${phaseVar(p.key)}` }}>
            <PhaseIcon phase={p.key} className="size-16" />
            <div>
              <p className="eyebrow" style={{ color: phaseVar(p.key) }}>{p.eyebrow}</p>
              <h2 className="mt-2 text-4xl">{p.title}</h2>
              <p className="mt-3 max-w-3xl text-lg">{p.body}</p>
              <p className="eyebrow mt-5">Try this phase</p>
              <ul className="mt-2 flex flex-wrap gap-2">{p.tryThis.map((t) => <li key={t} className="rounded-full bg-studio-cream px-4 py-2 text-sm font-bold text-studio-plum">{t}</li>)}</ul>
              <p className="mt-5 text-sm font-bold text-muted-foreground">Time of day: {p.timeOfDay} · Tarot suit: {p.suit} · {p.element}</p>
            </div>
          </div>
        </Section>
      ))}

      <Section>
        <h2 className="text-4xl md:text-[44px]">The rhythm at every scale</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">The same four phases repeat in a day, a moon and a year. Readers can follow whichever one fits their life right now.</p>
        <div className="glass mt-6 overflow-x-auto p-2">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <thead><tr className="text-studio-plum">{["Phase", "In a day", "In a moon", "In a year", "Element and tarot suit"].map((h) => <th key={h} className="p-4 font-extrabold">{h}</th>)}</tr></thead>
            <tbody>
              {scaleRows.map((r) => {
                const ph = phases.find((x) => x.key === r.phase)!;
                return (
                  <tr key={r.phase} className="border-t">
                    <td className="p-4 font-display text-lg" style={{ color: phaseVar(r.phase) }}>{ph.name}</td>
                    <td className="p-4">{r.day}</td><td className="p-4">{r.moon}</td><td className="p-4">{r.year}</td><td className="p-4">{r.suit}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {deepPhases.map((d) => (
        <Section key={d.key}>
          <article className="glass p-8 md:p-12" style={{ borderLeft: `8px solid ${phaseVar(d.key)}` }}>
            <div className="flex items-center gap-4"><PhaseIcon phase={d.key} /><h2 className="text-3xl md:text-4xl">{d.heading}</h2></div>
            <p className="eyebrow mt-4" style={{ color: phaseVar(d.key) }}>{d.eyebrow}</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                <p><strong>The energy.</strong> {d.energy}</p>
                <p><strong>The mindset.</strong> {d.mindset}</p>
                <p className="rounded-3xl p-5" style={{ backgroundColor: tint(phaseVar(d.key), 14) }}><strong>Your permission.</strong> <em className="font-display text-lg">{d.permission}</em></p>
                <p><strong>Go easy on</strong> {d.goEasy}</p>
              </div>
              <div className="space-y-5">
                <div><p className="font-bold text-studio-plum">What to plan this phase</p><ul className="mt-2 list-disc space-y-1 pl-5">{d.plan.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><p className="font-bold text-studio-plum">Journal prompts</p><ul className="mt-2 list-disc space-y-1 pl-5">{d.prompts.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <p><strong>The ritual: {d.ritualName}.</strong> {d.ritual}</p>
              </div>
            </div>
          </article>
        </Section>
      ))}

      <Section>
        <div className="glass p-8 md:p-12">
          <h2 className="text-3xl">If the moon doesn't fit your life</h2>
          <p className="mt-3 max-w-3xl">The moon is a suggestion, not a rule. You can follow your own cycle, your family's season, or simply this week. Start the rhythm on any Monday, give each phase about a week, and come back to Plan whenever you need a fresh start.</p>
        </div>
      </Section>

      <Section>
        <div className="night p-8 text-center md:p-14">
          <p className="font-display text-3xl italic md:text-4xl">The moon is a suggestion, not a rule.</p>
          <p className="mt-3 text-studio-cream/85">Miss a phase? Pick up wherever you are. The cycle always comes back around.</p>
          <Link to="/philosophy/care-petals" className="pill pill-cream mt-6">Meet the Care Petals</Link>
        </div>
      </Section>
    </>
  );
}
