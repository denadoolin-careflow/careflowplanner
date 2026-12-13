import { useState } from "react";
import { petals, biggestGap, petalByKey } from "@/components/studio/data/petals";
import { PetalIcon } from "./icons";

export function PetalCheckIn() {
  const [open, setOpen] = useState(false);
  const [ratings, setRatings] = useState<Record<string, { now: number; want: number }>>(
    () => Object.fromEntries(petals.map((p) => [p.key, { now: 3, want: 3 }])),
  );
  const [result, setResult] = useState<string | null | undefined>(undefined);
  if (!open) return <button type="button" className="pill pill-primary mt-6" onClick={() => setOpen(true)}>Try the check-in</button>;
  const set = (k: string, f: "now" | "want", v: number) => setRatings((r) => ({ ...r, [k]: { ...(r[k] ?? { now: 3, want: 3 }), [f]: v } }));
  const top = result ? petalByKey(result as never) : null;
  return (
    <div className="mt-8">
      <ul className="grid gap-3 md:grid-cols-2">
        {petals.map((p) => (
          <li key={p.key} className={"glass p-4 " + (result === p.key ? "ring-2 ring-ring" : "")}>
            <div className="flex items-center gap-3"><PetalIcon petal={p.key} className="size-9" /><span className="font-display text-lg text-studio-plum">{p.name}</span></div>
            {(["now", "want"] as const).map((f) => (
              <fieldset key={f} className="mt-3 flex items-center gap-2">
                <legend className="sr-only">{p.name} {f === "now" ? "now" : "want"}</legend>
                <span className="w-12 text-sm font-bold text-muted-foreground">{f === "now" ? "Now" : "Want"}</span>
                {[1, 2, 3, 4, 5].map((v) => (
                  <label key={v} className="cursor-pointer">
                    <input type="radio" name={`${p.key}-${f}`} value={v} checked={ratings[p.key]?.[f] === v} onChange={() => set(p.key, f, v)} className="peer sr-only" />
                    <span className="flex size-9 items-center justify-center rounded-full border text-sm font-bold text-studio-plum peer-checked:bg-studio-plum peer-checked:text-studio-cream peer-focus-visible:ring-2 peer-focus-visible:ring-ring">{v}</span>
                  </label>
                ))}
              </fieldset>
            ))}
          </li>
        ))}
      </ul>
      <button type="button" className="pill pill-primary mt-6" onClick={() => setResult(biggestGap(ratings))}>Show my petal</button>
      <div aria-live="polite">
        {result === null && <p className="glass mt-4 p-5">Every petal feels the way you'd like right now. Let that count.</p>}
        {top && (
          <div className="glass mt-4 flex gap-4 p-6">
            <PetalIcon petal={top.key} />
            <div>
              <p className="eyebrow">This petal needs water</p>
              <p className="font-display text-2xl text-studio-plum">{top.name}</p>
              <p className="mt-1"><strong>One small step:</strong> {top.step}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
