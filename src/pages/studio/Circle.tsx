import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { EmailSignup } from "@/components/studio/EmailSignup";

export default function Circle() {
  return (
    <section className="container-site mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
      <div>
        <p className="eyebrow">THE CAREFLOW CIRCLE</p>
        <h1 className="mt-3 text-[44px] md:text-[60px]">A letter for each new moon</h1>
        <p className="mt-5 text-lg">The CareFlow Circle is our free newsletter. One letter arrives at each new moon, about once a month, with everything you need to plan the next cycle gently.</p>
        <div className="glass mt-8 p-8">
          <h2 className="text-2xl">In every letter</h2>
          <ul className="mt-4 space-y-3">
            {["This month's Moonscape: the phases, signs and one action for each week", "Three gentle planning prompts", "A new Care Corner post", "First word on new planners, guides and the app"].map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-studio-plan" aria-hidden />{t}</li>)}
          </ul>
        </div>
      </div>
      <div className="night p-8 md:p-10 lg:mt-24">
        <p><strong className="text-studio-gold">When you join, you get</strong> the free CareFlow Starter Kit: a weekly page, a brain dump sheet and a phase checklist to print or use on your tablet.</p>
        <EmailSignup list="circle" buttonLabel="Join the Circle" onNight compact className="mt-6" helperText="One email each new moon. No spam, no pressure. Leave anytime with one click." />
        <div className="mt-8 border-t border-studio-cream/20 pt-6"><p className="font-display text-xl">Circle members' area</p><p className="mt-1 text-studio-cream/85">Your purchases, freebies and a gentle community of caregivers.</p><Link to="/auth" className="pill pill-cream mt-4">Member sign in</Link></div>
      </div>
    </section>
  );
}
