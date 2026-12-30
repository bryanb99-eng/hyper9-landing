import { Link } from "@/lib/Link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const ITEMS = [
  {
    q: "Do I have to replace the software I already use?",
    a: "No. We build around what's already working — your calendar, your accounting tool, your phone system, the spreadsheet you've had for six years. If something is genuinely costing you hours, we'll tell you on the audit, and that's a decision you make.",
  },
  {
    q: "How long until it's actually running?",
    a: "The audit takes 30 minutes. First automations are usually live within two to three weeks, tested on real jobs before they touch a customer. We deploy one system at a time so nothing breaks mid-season.",
  },
  {
    q: "Will my customers know they're talking to a machine?",
    a: "Yes. The assistant says it's an AI assistant for your company. It answers, asks the right questions and books the visit. Anything that needs judgement goes straight to you.",
  },
  {
    q: "What does it cost?",
    a: "A fixed build fee for each system plus a monthly retainer to run and tune it. The exact number depends on how much we're automating, and you'll have it in writing after the audit — before anything is built.",
  },
  {
    q: "I'm not a hardscape contractor. Can you still help?",
    a: "We're starting with hardscape because that's where we can be genuinely useful fastest. If you're in an adjacent trade — landscape, masonry, outdoor living — tell us on the form and we'll be honest about whether we're the right fit.",
  },
  {
    q: "Who owns the automations and the data?",
    a: "You do. The accounts stay in your name, the data stays in your tools, and the documentation is yours. If we part ways, everything keeps running or hands over cleanly.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="relative scroll-mt-24 border-b border-white/10 py-20 lg:py-28">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            index="06"
            label="Questions"
            title={<>Straight answers.</>}
            intro="If something isn't here, ask it on the audit. We'd rather tell you no than sell you something that doesn't fit."
          />
          <Link
            to="/"
            hash="contact"
            className="mt-8 inline-flex font-mono text-[10.5px] uppercase tracking-[0.2em] text-primary underline-offset-8 hover:underline"
          >
            Ask on the call →
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {ITEMS.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="border-b border-white/10 first:border-t"
              >
                <AccordionTrigger className="py-6 text-left font-heading text-[15.5px] font-medium uppercase tracking-tight text-white/85 hover:text-white hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-6 text-[14.5px] leading-relaxed text-white/50">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}