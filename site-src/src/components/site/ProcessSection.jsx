import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    n: "01",
    title: "The review",
    time: "30 minutes",
    body: "We follow one homeowner from first call to signed quote and mark every spot you could lose them. You keep the list whether you hire us or not.",
  },
  {
    n: "02",
    title: "The setup",
    time: "2–3 weeks",
    body: "We set up the answering, the questions and the booking around your services, your area and your job minimum. We test it before a homeowner ever talks to it.",
  },
  {
    n: "03",
    title: "The bookings",
    time: "Ongoing",
    body: "Homeowners who fit land on your calendar. You run the consult and close the job. We keep tuning it as your season and services change.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative scroll-mt-24 border-b border-white/10 py-20 lg:py-28">
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true" />
      <div className="shell relative">
        <Reveal>
          <SectionHeading
            index="03"
            label="The process"
            title={<>Three steps. No disruption.</>}
            intro="You keep running crews. We set it up in the background and hand you something that already works."
          />
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-white/10 lg:block" aria-hidden="true" />
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.1}>
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 flex h-[52px] w-[52px] items-center justify-center border border-white/15 bg-[#0A0A0A] font-mono text-[12px] tracking-[0.1em] text-primary">
                      {step.n}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">{step.time}</span>
                  </div>
                  <h3 className="mt-7 text-[20px] font-medium uppercase tracking-tight text-white">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-white/50">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-16 flex flex-col gap-4 border border-white/10 bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="text-sm text-white/60">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">What we need</span>
              <span className="mt-2 block">
                Your job minimum, your service area, your calendar, and one decision maker on the call.
              </span>
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
              No long contracts to start
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}