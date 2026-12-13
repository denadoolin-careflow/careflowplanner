import { Link } from "react-router-dom";
import { Sunrise, Sunset } from "lucide-react";
import { Section } from "@/components/studio/bits";
import { EmailSignup } from "@/components/studio/EmailSignup";

const features = [
  ["Calendar", "Events and tasks in one view, each colored by its Care Petal, with moon phases on every day"],
  ["Care Petals", "Nine areas of home life, each with its own page, color and icon"],
  ["Plan my week", "Plan by phase, see each week's Care, Cook, Clean, Create and Cosmic at a glance"],
  ["Life garden", "Values, life areas and goals that keep your plans pointed at what matters"],
  ["Planting & Pruning", "A new moon planting list and a full moon pruning review"],
  ["Care hub", "Family health info, prescriptions and refill reminders in one place"],
  ["Family command center", "Share important care info with your partner through a simple link"],
  ["Exhale Room", "A quiet moonlit space for hard moments, with a let go log"],
  ["Mood journal", "Track how you feel alongside the moon and your energy, with kind guidance"],
  ["Petal Review", "See where your time went this month, quarter or year"],
];
export default function AppPage() {

  return (
    <>
      <section className="container-site mt-12 md:mt-20">
        <p className="eyebrow">THE CAREFLOW APP</p>
        <h1 className="mt-3 max-w-4xl text-[44px] md:text-[62px]">Your whole home life, in one calm place</h1>
        <p className="mt-5 max-w-2xl text-lg">CareFlow brings your family calendar, your Care Petals and the moon's rhythm together, so you can see what matters today and set the rest down.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#waitlist" className="pill pill-primary">Join the waitlist</a>
          <a href="#how" className="pill pill-ghost">See how it works</a>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Already signed up? <Link to="/auth" className="font-bold text-studio-rose underline">Open the app</Link>.</p>
      </section>
      <Section id="how" className="scroll-mt-28">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass p-8"><Sunrise className="size-8 text-studio-grow" aria-hidden /><p className="mt-4"><strong className="font-display text-2xl font-medium text-studio-plum">Morning Brief.</strong> Start the day with what matters: today's plan, the weather, important emails and the cosmic weather, in one glowing card.</p></div>
          <div className="night p-8"><Sunset className="size-8 text-studio-gold" aria-hidden /><p className="mt-4"><strong className="font-display text-2xl font-medium">Evening Exhale.</strong> At 6 PM the app softens into evening mode. Notice what you did, move what can wait, and breathe out.</p></div>
        </div>
      </Section>
      <Section>
        <h2 className="text-4xl md:text-[44px]">What's inside</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([t, d]) => <div key={t} className="glass p-6"><h3 className="text-xl">{t}</h3><p className="mt-2 text-[15px] text-muted-foreground">{d}</p></div>)}
        </div>
      </Section>
      <Section>
        <h2 className="text-4xl md:text-[44px]">Made for real life</h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          <li className="glass p-6"><strong className="text-studio-plum">For caregivers</strong> whose week can change in an afternoon</li>
          <li className="glass p-6"><strong className="text-studio-plum">For busy moms</strong> holding the family calendar in their heads</li>
          <li className="glass p-6"><strong className="text-studio-plum">For neurodivergent minds</strong> who need fewer clicks and kinder nudges</li>
        </ul>
      </Section>
      <Section id="waitlist" className="scroll-mt-28">
        <div className="night grid gap-8 p-8 md:grid-cols-2 md:items-center md:p-14">
          <div><h2 className="text-4xl md:text-[44px]">Be first in the door</h2><p className="mt-3 text-studio-cream/85">Join the waitlist and we'll let you know the moment CareFlow opens.</p></div>
          <EmailSignup list="app-waitlist" buttonLabel="Join the waitlist" onNight />
        </div>
      </Section>
    </>
  );
}
