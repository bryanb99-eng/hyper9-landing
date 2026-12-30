import why_slab from "@/assets/why-slab.webp";
import { Image } from "@/components/ui/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const SLAB =
  why_slab;

const POINTS = [
  {
    k: "The work is physical",
    v: "Stone, drainage, grade, weather. The variables are real, and so is the cost of a job that gets mispriced.",
  },
  {
    k: "The phone never stops",
    v: "Homeowners call three contractors in an hour. The one who answers first usually wins the job.",
  },
  {
    k: "The office is the leak",
    v: "Every hour spent on voicemail, quotes and invoices is an hour you're not selling or building.",
  },
];

export default function WhySection() {
  return (
    <section id="why" className="relative scroll-mt-24 overflow-hidden border-b border-white/10 py-20 lg:py-28">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10">
              <Image
                src={SLAB}
                alt="Suspended slabs of dark slate and granite cut by red laser lines"
                fittingType="fill"
                className="h-full w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
              <span className="absolute bottom-4 left-4 border border-white/20 bg-black/50 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/70 backdrop-blur-sm">
                Hardscape / 001
              </span>
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-4 hidden h-24 w-24 border-b border-r border-primary/40 sm:block" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading
            index="04"
            label="Why hardscape first"
            title={<>We started where the need is loudest.</>}
            intro="Hyper9 Media is an AI-powered customer acquisition agency. We're opening with hardscape contractors because the gap between how good the work is and how well the business runs is widest here."
          />
          <dl className="mt-10 space-y-6">
            {POINTS.map((p) => (
              <div key={p.k} className="border-l border-white/15 pl-5">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{p.k}</dt>
                <dd className="mt-2 text-[14.5px] leading-relaxed text-white/55">{p.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}