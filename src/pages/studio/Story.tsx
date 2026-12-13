import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { PhilosophyMenu, PhotoPlaceholder, Section } from "@/components/studio/bits";

const beliefs = [
  { t: "You're allowed to be cared for too.", b: "Your needs belong on the list. Every plan has room for your rest." },
  { t: "The moon is a suggestion, not a rule.", b: "Follow the phases, your cycle or your family's season. Life comes first." },
  { t: "Letting go is part of the plan.", b: "Unfinished isn't failure. It's room for the next moon." },
];
export default function Story() {
  return (
    <>
      <PhilosophyMenu />
      <section className="container-site mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <p className="eyebrow">OUR STORY</p>
          <h1 className="mt-3 text-[44px] md:text-[60px]">It started at a kitchen table</h1>
          <p className="mt-5 text-lg">Between appointments, school forms, meals and medicine, one mom was keeping the whole family's life in her head. Every planner she tried asked her to do more, faster.</p>
          <p className="mt-4 text-lg">So she started planning by the moon instead: a time to choose, a time to build, a time to tend, and a time to let things go. The weeks felt lighter. CareFlow grew from there.</p>
          <p className="mt-4 text-lg">Today CareFlow Studio makes planners, guides, a tarot deck and an app for anyone who carries the mental load.</p>
        </div>
        <PhotoPlaceholder note="the founder's planner, tea and a child's drawing on the kitchen table." className="mx-auto w-full max-w-sm" />
      </section>
      <Section>
        <div className="night p-8 text-center md:p-14">
          <p className="eyebrow !text-studio-gold">OUR MISSION</p>
          <p className="mx-auto mt-4 max-w-3xl font-display text-2xl italic leading-snug md:text-3xl">To help caregivers and busy moms carry less, plan with the moon, and make room for their own care, one phase at a time.</p>
        </div>
      </Section>
      <Section>
        <p className="eyebrow">WHAT WE BELIEVE</p>
        <h2 className="mt-2 text-4xl md:text-[44px]">Three gentle beliefs</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {beliefs.map((b, i) => (
            <li key={b.t} className="glass p-7">
              <span className="font-display text-4xl text-studio-rose">{i + 1}</span>
              <p className="mt-3 font-display text-xl font-semibold italic text-studio-plum">{b.t}</p>
              <p className="mt-2 text-muted-foreground">{b.b}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass p-8">
            <h2 className="text-3xl">What we promise</h2>
            <ul className="mt-5 space-y-3">{["Plain words and short steps", "Tools that work on hard weeks, not just good ones", "Moon guidance that tells you what to do, then why"].map((t) => <li key={t} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-studio-plan" aria-hidden />{t}</li>)}</ul>
          </div>
          <div className="glass p-8">
            <h2 className="text-3xl">What we'll never do</h2>
            <ul className="mt-5 space-y-3">{["Guilt you for a blank week", "Sell hustle as self-care", "Rush you with countdown pressure"].map((t) => <li key={t} className="flex gap-3"><X className="mt-1 size-5 shrink-0 text-studio-letgo" aria-hidden />{t}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section>
        <div className="night p-8 text-center md:p-14">
          <h2 className="text-4xl">See how the rhythm works</h2>
          <p className="mt-3 text-studio-cream/85">Four phases, nine petals, one gentle cycle.</p>
          <Link to="/philosophy/care-rhythm" className="pill pill-cream mt-6">Explore the Care Rhythm</Link>
        </div>
      </Section>
    </>
  );
}
