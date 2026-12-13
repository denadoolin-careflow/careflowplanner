import { phases, type PhaseKey } from "@/components/studio/data/rhythm";
import { cn } from "@/lib/utils";
import { PhaseIcon } from "./icons";

export function PhaseBadge({ phase, className }: { phase: PhaseKey | null | undefined; className?: string }) {
  const detail = phases.find((item) => item.key === phase);
  if (!detail) return null;
  return <span data-phase={detail.key} title={detail.when} aria-label={`Moon phase: ${detail.name} — ${detail.when}`} className={cn("phase-tag inline-flex w-fit items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-sm font-bold text-studio-plum", className)}><PhaseIcon phase={detail.key} className="size-7" />{detail.name}</span>;
}