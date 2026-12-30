import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const usd = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    Math.round(n)
  );

function Slider({ label, value, onChange, min, max, step, format }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">{label}</label>
        <span className="font-heading text-[15px] font-medium text-white">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-none bg-white/15"
        style={{ accentColor: "#FF1F1F" }}
        aria-label={label}
      />
    </div>
  );
}

export default function MathSection() {
  const [jobs, setJobs] = useState(14);
  const [avg, setAvg] = useState(15000);
  const [missed, setMissed] = useState(18);

  const lostYear = jobs * 12 * (missed / 100) * avg;
  const recovered = lostYear * 0.4;

  return (
    <section id="math" className="relative scroll-mt-24 border-b border-white/10 py-20 lg:py-28">
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-20">
        <Reveal>
          <SectionHeading
            index="05"
            label="The math"
            title={<>A missed quote is a paid job for someone else.</>}
            intro="You don't need more leads. You need to stop losing the ones already calling. Move the sliders to your own numbers."
          />
          <p className="mt-8 max-w-md text-sm leading-relaxed text-white/40">
            The number on the right is what slow follow-up costs at your volume — and what recovering even part
            of it is worth over a year.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative border border-white/10 bg-[#0B0B0B] p-6 sm:p-9">
            <div
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{ background: "radial-gradient(100% 80% at 100% 0%, rgba(255,31,31,0.12), transparent 60%)" }}
              aria-hidden="true"
            />
            <div className="relative space-y-7">
              <Slider
                label="Quote requests / month"
                value={jobs}
                onChange={setJobs}
                min={2}
                max={60}
                step={1}
                format={(v) => `${v}`}
              />
              <Slider
                label="Average job value"
                value={avg}
                onChange={setAvg}
                min={1000}
                max={60000}
                step={500}
                format={usd}
              />
              <Slider
                label="Quotes lost to slow follow-up"
                value={missed}
                onChange={setMissed}
                min={5}
                max={60}
                step={1}
                format={(v) => `${v}%`}
              />

              <div className="border-t border-white/10 pt-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Revenue walking out the door
                </p>
                <p className="mt-3 font-heading text-[clamp(2.2rem,5vw,3.2rem)] font-medium leading-none text-white">
                  {usd(lostYear)}
                  <span className="ml-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/35">/ year</span>
                </p>

                <div className="mt-6 flex items-baseline justify-between gap-4 border border-primary/30 bg-primary/[0.07] px-4 py-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                    Recover 40% of it
                  </span>
                  <span className="font-heading text-lg font-medium text-primary">{usd(recovered)}</span>
                </div>

                <p className="mt-4 text-[11.5px] leading-relaxed text-white/30">
                  Illustrative math, not a guarantee. Your numbers will be your numbers.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}