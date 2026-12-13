import { Link } from "react-router-dom";
import { PhaseIcon, phaseVar } from "./icons";
import type { PhaseKey } from "@/components/studio/data/rhythm";

export const decemberPhases: { when: string; phase: PhaseKey; name: string; text: string }[] = [
  { when: "To Dec 7", phase: "letgo", name: "Let go", text: "Clear one shelf, one list, one obligation before the new moon." },
  { when: "From Dec 8", phase: "plan", name: "Plan", text: "Choose the three holiday things that matter. Plant those." },
  { when: "Waxing", phase: "grow", name: "Grow", text: "Batch the gifts, the cooking, the cards. Ask for help early." },
  { when: "From Dec 23", phase: "care", name: "Care", text: "Be with your people. Let rest count as a task done." },
];

export function DecemberFeature({ asPageTitle }: { asPageTitle?: boolean }) {
  const H = asPageTitle ? "h1" : "h2";
  return (
    <div className="night p-8 md:p-14">
      <p className="eyebrow !text-studio-gold">MOONSCAPE MONTHLY · DECEMBER 2026</p>
      <H className="mt-3 text-4xl md:text-[44px]">Rest is part of the plan</H>
      <p className="mt-3 max-w-2xl text-studio-cream/85">December's moon begins in Sagittarius and peaks just before the holidays. Here's how to move through the month without carrying all of it.</p>
      <p className="mt-4 font-bold text-studio-gold">Full moon · Dec 23, 8:28 PM · New moon in Sagittarius · Dec 8</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {decemberPhases.map((d) => (
          <div key={d.when} className="rounded-3xl border border-studio-cream/15 bg-studio-cream/5 p-5">
            <PhaseIcon phase={d.phase} className="size-9" />
            <p className="mt-3 text-xs font-extrabold uppercase tracking-[.16em] text-studio-gold">{d.when}</p>
            <p className="font-display text-xl" style={{ color: `color-mix(in oklab, ${phaseVar(d.phase)} 60%, var(--cream))` }}>{d.name}</p>
            <p className="mt-1 text-[15px] text-studio-cream/85">{d.text}</p>
          </div>
        ))}
      </div>
      {!asPageTitle && <Link to="/moonscape" className="pill pill-cream mt-8">Read December's moonscape</Link>}
    </div>
  );
}
