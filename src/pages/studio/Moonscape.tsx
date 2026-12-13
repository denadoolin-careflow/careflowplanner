import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { DecemberFeature } from "@/components/studio/December";

const items = ["One thing I'm letting go of this month", "My three holiday moments", "One task I'll ask someone else to do", "One evening that's just for rest"];
const KEY = "careflow-december-2026-checkin";

export default function Moonscape() {
  const [checked, setChecked] = useState<boolean[]>(items.map(() => false));
  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) ?? "null"); if (Array.isArray(v)) setChecked(items.map((_, i) => !!v[i])); } catch { /* ignore */ }
  }, []);
  const toggle = (i: number) => setChecked((c) => { const n = c.map((x, j) => (j === i ? !x : x)); localStorage.setItem(KEY, JSON.stringify(n)); return n; });
  return (
    <>
      <section className="container-site mt-12"><DecemberFeature asPageTitle /></section>
      <article className="container-site mt-12 max-w-3xl space-y-5 text-lg">
        <p><strong>December asks for less, not more.</strong> The month is full before it starts: school events, gifts, travel, family. The moon gives us a kinder way through it.</p>
        <p><strong className="text-studio-letgo">Let go, to December 7.</strong> The old moon is fading. Before the new one arrives, set something down: a shelf of clutter, a commitment you dread, a tradition that no longer fits. Less to carry makes room for what you choose next.</p>
        <p><strong className="text-studio-plan">Plan, from December 8.</strong> The new moon in Sagittarius is a fresh page. Ask: what three holiday moments matter most this year? Write them down. Everything else is optional.</p>
        <p><strong className="text-studio-grow">Grow, as the moon waxes.</strong> Energy builds through mid-December. Use it for the doing: batch the baking, wrap in one evening, send the cards in one sitting. Ask for help while there's still time to get it.</p>
        <p><strong className="text-studio-care">Care, from the full moon on December 23.</strong> The full moon lands right before the holidays. Turn toward the people in the room. Rest counts. So does saying no to one more errand.</p>
        <div className="glass p-8">
          <h2 className="text-3xl">Your December check-in</h2>
          <ul className="mt-5 space-y-3">
            {items.map((t, i) => (
              <li key={t}>
                <label className="flex cursor-pointer items-center gap-3">
                  <input type="checkbox" checked={checked[i] ?? false} onChange={() => toggle(i)} className="peer sr-only" />
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-studio-plum text-studio-cream peer-checked:bg-studio-plum peer-focus-visible:ring-2 peer-focus-visible:ring-ring" aria-hidden>{checked[i] && <Check className="size-4" />}</span>
                  <span className={checked[i] ? "text-muted-foreground line-through" : ""}>{t}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
        <p>Want next month's moonscape in your inbox? <Link to="/circle" className="font-bold text-studio-rose underline">Join the CareFlow Circle.</Link></p>
      </article>
    </>
  );
}
