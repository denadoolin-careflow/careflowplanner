import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section } from "@/components/studio/bits";

const faqs: [string, string][] = [
  ["Do I need to know astrology to use CareFlow?", "Not at all. Every phase tells you what to do in plain words. The moon is a gentle guide, not a test."],
  ["What if I miss a phase?", "Pick up wherever you are. The cycle always comes back around, and Let go is part of the plan."],
  ["How do I get my digital download?", "Right after checkout, you'll get an email with your download link. You can also download from the confirmation page."],
  ["Which apps work with the digital planner?", "GoodNotes, Notability and most PDF annotation apps on iPad and Android tablets. You can also print the pages."],
  ["Can I print the planner and printables?", "Yes. Print them at home for personal use as often as you like."],
  ["When does the 2027 planner arrive?", "Pre-orders download on [release date]. The planner runs March 2027 to February 2028, starting with the astrological new year."],
  ["What's your refund policy?", "[Refund policy: for example, digital files can't be returned once downloaded, but write to us if something isn't right and we'll make it right.]"],
  ["Is the CareFlow app available yet?", "Yes. Sign in to start planning with CareFlow today."],
  ["What time zone are the moon dates in?", "Eastern time."],
];

export default function Help() {
  return (
    <>
      <section className="container-site mt-12 max-w-4xl">
        <h1 className="text-[44px] md:text-[56px]">Frequently asked questions</h1>
        <Accordion type="single" collapsible className="glass mt-8 px-6">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`} className="last:border-b-0">
              <AccordionTrigger className="font-display text-lg text-studio-plum hover:no-underline">{q}</AccordionTrigger>
              <AccordionContent className="text-[16px]">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
      <Section id="contact" className="max-w-4xl scroll-mt-28">
        <div className="glass p-8 md:p-12">
          <h2 className="text-4xl">We'd love to hear from you</h2>
          <p className="mt-3">Questions about an order, a download, or just want to say hi? Send a note and we'll write back within [2 business days].</p>
          <p className="mt-6 text-sm text-muted-foreground">Email: [hello@yourdomain.com] · Instagram: @careflowstudio [confirm handle]</p>
        </div>
      </Section>
      <Section id="small-print" className="max-w-4xl scroll-mt-28">
        <div className="glass p-8">
          <h2 className="text-3xl">Small print</h2>
          <ul className="mt-4 space-y-3">
            <li><strong>Personal use:</strong> Files are for your own personal use. Please don't share or resell them.</li>
            <li><strong>Not medical advice:</strong> CareFlow content is for planning and reflection. It isn't medical, mental health or financial advice.</li>
            <li><strong>Moon dates:</strong> Moon phases and signs are in Eastern time.</li>
          </ul>
        </div>
      </Section>
    </>
  );
}
