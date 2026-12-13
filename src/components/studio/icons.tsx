import { CalendarCheck, CookingPot, Sparkles, Users, Heart, RefreshCw, Pencil, Moon, CircleDollarSign, Sprout, Sun, type LucideIcon } from "lucide-react";
import type { PetalKey } from "@/components/studio/data/petals";
import type { PhaseKey } from "@/components/studio/data/rhythm";
import { cn } from "@/lib/utils";
import connectIcon from "@/assets/petals/connect.png.asset.json";
import cycleIcon from "@/assets/petals/cycle.png.asset.json";
import careIcon from "@/assets/petals/care.png.asset.json";
import cookIcon from "@/assets/petals/cook.png.asset.json";
import currencyIcon from "@/assets/petals/currency.png.asset.json";
import cleanIcon from "@/assets/petals/clean.png.asset.json";
import coordinateIcon from "@/assets/petals/coordinate.png.asset.json";
import cosmicIcon from "@/assets/petals/cosmic.png.asset.json";
import createIcon from "@/assets/petals/create.png.asset.json";

// Founder-supplied petal icons; petals without an image fall back to a drawn line icon.
const petalImages: Partial<Record<PetalKey, string>> = { connect: connectIcon.url, cycle: cycleIcon.url, care: careIcon.url, cook: cookIcon.url, currency: currencyIcon.url, clean: cleanIcon.url, coordinate: coordinateIcon.url, create: createIcon.url, cosmic: cosmicIcon.url };

export const phaseIcons: Record<PhaseKey, LucideIcon> = { plan: Sprout, grow: Sun, care: Heart, letgo: Moon };
export const petalIcons: Record<PetalKey, LucideIcon> = {
  coordinate: CalendarCheck, cook: CookingPot, clean: Sparkles, connect: Users, care: Heart,
  cycle: RefreshCw, create: Pencil, cosmic: Moon, currency: CircleDollarSign,
};
export const petalColor = (k: PetalKey) => `var(--st-p-${k})`;
export const phaseVar = (k: PhaseKey) => `var(--st-${k})`;

export function PhaseIcon({ phase, className }: { phase: PhaseKey; className?: string }) {
  const Icon = phaseIcons[phase];
  return (
    <span className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full text-studio-cream", className)} style={{ backgroundColor: phaseVar(phase) }} aria-hidden>
      <Icon className="size-1/2" strokeWidth={1.75} />
    </span>
  );
}
export function PetalIcon({ petal, className }: { petal: PetalKey; className?: string }) {
  const img = petalImages[petal];
  if (img) return <img src={img} alt="" aria-hidden loading="lazy" className={cn("inline-block size-11 shrink-0 rounded-full", className)} />;
  const Icon = petalIcons[petal];
  return (
    <span className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full text-studio-cream", className)} style={{ backgroundColor: petalColor(petal) }} aria-hidden>
      <Icon className="size-1/2" strokeWidth={1.75} />
    </span>
  );
}
