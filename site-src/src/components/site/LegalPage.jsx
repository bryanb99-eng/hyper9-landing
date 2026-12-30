import { Link } from "@/lib/Link";
import { ArrowLeft } from "lucide-react";

export default function LegalPage({ eyebrow, title, updated, intro, sections }) {
  return (
    <div className="relative">
      <div
        className="tech-grid pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-40"
        style={{ maskImage: "linear-gradient(to bottom, black, transparent)" }}
        aria-hidden="true"
      />
      <div className="shell relative py-16 lg:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3 w-3" /> Back to home
        </Link>

        <p className="mt-12 font-mono text-[10.5px] uppercase tracking-[0.26em] text-primary">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-[clamp(2rem,5vw,3.6rem)] font-medium uppercase text-white">{title}</h1>
        <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">Last updated {updated}</p>

        <div className="mt-12 grid gap-12 border-t border-white/10 pt-12 lg:grid-cols-[0.6fr_1.4fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <p className="label-mono">On this page</p>
            <ul className="mt-5 space-y-2.5">
              {sections.map((s, i) => (
                <li key={s.heading}>
                  <a
                    href={`#s-${i}`}
                    className="text-[12.5px] leading-snug text-white/40 transition-colors hover:text-white"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-3xl">
            {intro && <p className="text-[15px] leading-relaxed text-white/60">{intro}</p>}
            <div className="mt-10 space-y-10">
              {sections.map((s, i) => (
                <section key={s.heading} id={`s-${i}`} className="scroll-mt-28">
                  <h2 className="font-heading text-[17px] font-medium uppercase tracking-tight text-white">
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-3">
                    {s.email && <a href={`mailto:${s.email}`} className="text-sm text-white/70 underline underline-offset-4 hover:text-white">{s.email}</a>}
                    {s.body.map((p, j) =>
                      p.startsWith("- ") ? (
                        <p key={j} className="flex gap-3 text-[14.5px] leading-relaxed text-white/55">
                          <span className="mt-[2px] text-primary" aria-hidden="true">
                            —
                          </span>
                          <span>{p.slice(2)}</span>
                        </p>
                      ) : (
                        <p key={j} className="text-[14.5px] leading-relaxed text-white/55">
                          {p}
                        </p>
                      )
                    )}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 border-t border-white/10 pt-8">
              <p className="text-[13.5px] leading-relaxed text-white/40">
                Questions about this page?{" "}
                <Link to="/" hash="contact" className="text-white/70 underline underline-offset-4 hover:text-white">
                  Contact Hyper9 Media
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}