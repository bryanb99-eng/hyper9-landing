import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const MANUAL = [
  { task: "Quote requests sit in a voicemail box", cost: "2–3 days" },
  { task: "Estimates rebuilt by hand after dinner", cost: "6 hrs / wk" },
  { task: "Site photos scattered across texts and phones", cost: "unfindable" },
  { task: "Invoices sent weeks after the crew leaves", cost: "21+ days" },
  { task: "Follow-ups happen only if you remember", cost: "never" },
];

const HYPER9 = [
  { task: "Every inquiry answered, qualified and booked", cost: "under 60 sec" },
  { task: "Quotes drafted from your own pricing rules", cost: "same day" },
  { task: "Photos filed to the job, stage and client", cost: "automatic" },
  { task: "Invoice triggered the moment the job closes", cost: "on close" },
  { task: "Follow-ups run until the client replies", cost: "always" },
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
            title={<>Your best hours go to the office, not the build.</>}
            intro="You didn't get into hardscape to answer voicemails at 9pm. But the office side is where the money leaks — a missed call, a slow quote, an invoice nobody chased."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-14 grid border border-white/10 md:grid-cols-2">
          <div className="p-7 sm:p-10">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-white/25" aria-hidden="true" />
              <span className="label-mono">The manual way</span>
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
                <span className="label-mono text-white/70">The Hyper9 flow</span>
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
            Nothing here replaces your judgement or your crew. It removes the admin that eats the hours you
            should be spending on the next job — or at the dinner table.
          </p>
        </Reveal>
      </div>
    </section>
  );
}