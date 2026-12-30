import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const MANUAL = [
  { task: "New inquiries sit in a voicemail box", cost: "lost" },
  { task: "The callback happens after the crew goes home", cost: "too late" },
  { task: "You drive across town to a homeowner with no budget", cost: "half a day" },
  { task: "Booking the visit takes a week of phone tag", cost: "days" },
  { task: "Quotes go out and nobody follows up", cost: "silence" },
];

const HYPER9 = [
  { task: "Every call, text and form gets an answer", cost: "goal: 60 sec" },
  { task: "Homeowners are asked about scope, budget and timing", cost: "up front" },
  { task: "Poor fits are screened out before you drive", cost: "every time" },
  { task: "Serious ones pick a time on your calendar", cost: "booked" },
  { task: "Open quotes get followed up until they reply", cost: "always" },
];

function Row({ task, cost, muted }) {
  return (
    <li className="flex items-baseline justify-between gap-6 border-b border-white/[0.06] py-4 last:border-0">
      <span className={`text-[14.5px] leading-snug ${muted ? "text-white/40" : "text-white/85"}`}>{task}</span>
      <span
        className={`shrink-0 font-mono text-[10.5px] uppercase tracking-[0.16em] ${
          muted ? "text-white/25" : "text-primary"
        }`}
      >
        {cost}
      </span>
    </li>
  );
}

export default function ProblemSection() {
  return (
    <section id="problem" className="relative scroll-mt-24 border-b border-white/10 py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            label="The bottleneck"
            title={<>The job goes to whoever calls back first.</>}
            intro="A homeowner wants a new patio. They call you, and you're on a job site. By the time you call back at 7pm, somebody else is already on their calendar."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-14 grid border border-white/10 md:grid-cols-2">
          <div className="p-7 sm:p-10">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-white/25" aria-hidden="true" />
              <span className="label-mono">How jobs get lost</span>
            </div>
            <ul className="mt-7">
              {MANUAL.map((row) => (
                <Row key={row.task} {...row} muted />
              ))}
            </ul>
          </div>

          <div className="relative border-t border-white/10 p-7 sm:p-10 md:border-l md:border-t-0">
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(120% 90% at 100% 0%, rgba(255,31,31,0.14), transparent 62%)",
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-primary shadow-[0_0_10px_#FF1F1F]" aria-hidden="true" />
                <span className="label-mono text-white/70">How they get booked</span>
              </div>
              <ul className="mt-7">
                {HYPER9.map((row) => (
                  <Row key={row.task} {...row} />
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl border-l border-primary/60 pl-5 text-sm leading-relaxed text-white/45">
            You still design it, price it and close it. We make sure the right homeowners get to you before
            somebody else gets to them.
          </p>
        </Reveal>
      </div>
    </section>
  );
}