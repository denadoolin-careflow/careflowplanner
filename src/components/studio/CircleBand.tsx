import { EmailSignup } from "./EmailSignup";
import { Section } from "./bits";

export function CircleBand({ title, body, helper }: { title: string; body: string; helper?: string }) {
  return (
    <Section>
      <div className="night grid gap-8 p-8 md:grid-cols-2 md:items-center md:p-14">
        <div>
          <p className="eyebrow !text-studio-gold">THE CAREFLOW CIRCLE</p>
          <h2 className="mt-3 text-4xl md:text-[44px]">{title}</h2>
          <p className="mt-3 text-studio-cream/85">{body}</p>
        </div>
        <EmailSignup list="circle" buttonLabel="Join the Circle" onNight {...(helper ? { helperText: helper } : {})} />
      </div>
    </Section>
  );
}
