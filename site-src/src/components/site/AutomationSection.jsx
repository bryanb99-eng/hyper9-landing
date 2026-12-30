import auto_1 from "@/assets/auto-1.webp";
import auto_2 from "@/assets/auto-2.webp";
import auto_3 from "@/assets/auto-3.webp";
import auto_4 from "@/assets/auto-4.webp";
import auto_5 from "@/assets/auto-5.webp";
import { Link } from "@/lib/Link";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const GRANITE =
  auto_1;
const PAVERS =
  auto_2;
const CONCRETE =
  auto_3;
const STEEL =
  auto_4;
const WALL =
  auto_5;

const CARDS = [
  {
    id: "A1",
    title: "Every Inquiry Answered",
    body: "Calls, texts and form fills get an answer day or night, with a goal of under a minute. The homeowner hears from you while they're still thinking about the project.",
    replaces: "Voicemail tag",
    runs: "24 / 7",
    image: GRANITE,
    alt: "Polished dark granite paver surface under dramatic light",
  },
  {
    id: "A2",
    title: "Homeowners Qualified",
    body: "It asks about the project, the budget, the timing and the address. You know who's serious before you spend an afternoon driving out there.",
    replaces: "Wasted site visits",
    runs: "Every inquiry",
    image: CONCRETE,
    alt: "Freshly finished dark concrete slab with red survey marks",
  },
  {
    id: "A3",
    title: "Consults Booked",
    body: "Homeowners who fit pick a time on your calendar and get a reminder before the visit. You show up already knowing what they want.",
    replaces: "Days of phone tag",
    runs: "On your schedule",
    image: PAVERS,
    alt: "Stacked limestone pavers floating in a dark studio void",
  },
  {
    id: "A4",
    title: "Quotes Followed Up",
    body: "A quote that goes quiet isn't always a no. We keep checking in politely until they say yes, no or not yet.",
    replaces: "Hoping they call back",
    runs: "Until they reply",
    image: STEEL,
    alt: "Macro of brushed steel with a red laser measurement line",
  },
  {
    id: "A5",
    title: "Reviews & Referrals",
    body: "Asks for the review and the referral while the patio is still new, so a finished job helps bring in the next one.",
    replaces: "The awkward ask",
    runs: "After every job",
    image: WALL,
    alt: "Dry-stacked dark stone retaining wall lit at night",
  },
];

export default function AutomationSection() {
  return (
    <section id="automations" className="relative scroll-mt-24 border-b border-white/10 py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              index="02"
              label="What we do"
              title={<>From first call to booked consult.</>}
              intro="You already have homeowners reaching out. We help you answer them first, find out who's serious and get those people on your calendar."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border-l border-white/15 pl-5 font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.18em] text-white/35">
              Start with one piece
              <br />
              or run all five
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.id} delay={i * 0.06}>
              <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-[#0B0B0B] transition-colors duration-300 hover:border-primary/45">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fittingType="fill"
                    className="h-44 w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent" />
                  <span className="absolute left-4 top-4 border border-white/20 bg-black/40 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/70 backdrop-blur-sm">
                    {card.id}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[17px] font-medium uppercase tracking-tight text-white">{card.title}</h3>
                  <p className="mt-3 flex-1 text-[14px] leading-relaxed text-white/50">{card.body}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">Replaces</dt>
                      <dd className="mt-1.5 text-[12.5px] text-white/65">{card.replaces}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">Runs</dt>
                      <dd className="mt-1.5 text-[12.5px] text-primary">{card.runs}</dd>
                    </div>
                  </dl>
                </div>
                <span className="absolute inset-x-0 top-0 h-px scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <Link
              to="/"
              hash="contact"
              className="group relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden border border-primary/40 bg-primary/[0.06] p-7 transition-colors duration-300 hover:bg-primary/[0.12]"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{ background: "radial-gradient(120% 100% at 0% 100%, rgba(255,31,31,0.22), transparent 65%)" }}
                aria-hidden="true"
              />
              <div className="relative">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-primary">Free review</span>
                <h3 className="mt-5 text-[22px] font-medium uppercase leading-tight text-white">
                  Not sure where
                  <br />
                  jobs slip away?
                </h3>
                <p className="mt-4 text-[14px] leading-relaxed text-white/55">
                  Tell us what happens when a homeowner contacts you today. We'll show you where they drop off.
                </p>
              </div>
              <span className="relative mt-8 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white">
                Find my missed jobs
                <ArrowUpRight className="h-4 w-4 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}