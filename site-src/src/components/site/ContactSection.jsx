import { useEffect, useState } from "react";
import { Link } from "@/lib/Link";
import { Loader2 } from "lucide-react";
import { FORM_ACTION, SMS_CONSENT, FORM_VERSION, phoneError, sendAuditRequest } from "@/lib/auditRequest";
import Reveal from "./Reveal";

const TRADES = ["Hardscape", "Landscape", "Masonry", "Pool & Outdoor Living", "Other"];
const BOTTLENECKS = [
  "Missed calls & slow follow-up",
  "Estimates take too long",
  "Job photos & documentation",
  "Invoicing & collections",
  "Scheduling & crew updates",
  "Not sure yet",
];

const NEXT = [
  { k: "Within one business day", v: "We reply to confirm a 30-minute slot." },
  { k: "On the call", v: "We map where your hours go and what it would take to get them back." },
  { k: "After", v: "You get the plan in writing. Hire us or run it yourself." },
];

const inputBase =
  "h-12 w-full border border-white/15 bg-white/[0.03] px-4 text-[14px] text-white placeholder:text-white/30 transition-colors focus:border-primary/70 focus:outline-none";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    trade: "Hardscape",
    bottleneck: "",
    message: "",
    smsConsent: false,
    website: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [slow, setSlow] = useState(false);

  // The delivery service can take a minute or more: say so rather than look stuck.
  useEffect(() => {
    if (status !== "loading") {
      setSlow(false);
      return undefined;
    }
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "loading") return;
    const badPhone = phoneError(form);
    if (badPhone) {
      setError(badPhone);
      return;
    }
    setError("");
    setStatus("loading");
    try {
      await sendAuditRequest(form);
      setStatus("done");
    } catch {
      setStatus("idle");
      setError("Something went wrong sending that. Try again, or email bryan@hyper9media.com.");
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{ background: "radial-gradient(90% 70% at 50% 0%, rgba(255,31,31,0.1), transparent 65%)" }}
        aria-hidden="true"
      />
      <div className="shell relative grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.2em] text-primary">07</span>
            <span className="h-px w-8 bg-white/20" aria-hidden="true" />
            <span className="label-mono">Project intake</span>
          </div>
          <h2 className="mt-6 text-[clamp(2rem,4.6vw,3.6rem)] font-medium uppercase text-white">
            Book your
            <br />
            automation audit.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/55">
            Free, 30 minutes, no pitch deck. Bring your busiest week and we'll show you exactly which hours are
            recoverable.
          </p>

          <dl className="mt-10 space-y-6 border-t border-white/10 pt-8">
            {NEXT.map((n) => (
              <div key={n.k}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{n.k}</dt>
                <dd className="mt-2 text-[14px] leading-relaxed text-white/50">{n.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border border-white/10 bg-[#0B0B0B] p-6 sm:p-9">
            {status === "done" ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center">
                <span className="flex h-11 w-11 items-center justify-center border border-primary/50 bg-primary/10">
                  <span className="h-2 w-2 bg-primary shadow-[0_0_12px_#FF1F1F]" />
                </span>
                <h3 className="mt-6 font-heading text-2xl font-medium uppercase text-white">Request received</h3>
                <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-white/50">
                  Thanks{form.name ? `, ${form.name.split(" ")[0]}` : ""}. We'll be in touch within one business
                  day to lock in your audit.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setForm({
                      name: "",
                      company: "",
                      email: "",
                      phone: "",
                      trade: "Hardscape",
                      bottleneck: "",
                      message: "",
                      smsConsent: false,
                      website: "",
                    });
                  }}
                  className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.2em] text-primary underline-offset-8 hover:underline"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} action={FORM_ACTION} method="POST" className="space-y-4">
                <input type="hidden" name="_subject" value="Hyper9 website audit request" />
                <input type="hidden" name="_next" value="https://hyper9media.com/contact-received.html" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="form_version" value={FORM_VERSION} />
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="_honey" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="label-mono">Name *</label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={set("name")}
                      className={`${inputBase} mt-2`}
                      placeholder="Dana Whitlock"
                      autoComplete="name"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="label-mono">Company</label>
                    <input
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={set("company")}
                      className={`${inputBase} mt-2`}
                      placeholder="Whitlock Hardscape"
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="label-mono">Email *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={set("email")}
                      className={`${inputBase} mt-2`}
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="label-mono">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                      className={`${inputBase} mt-2`}
                      placeholder="(555) 000-0000"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="trade" className="label-mono">Trade</label>
                    <select
                      id="trade"
                      name="trade"
                      value={form.trade}
                      onChange={set("trade")}
                      className={`${inputBase} mt-2 appearance-none`}
                    >
                      {TRADES.map((t) => (
                        <option key={t} value={t} className="bg-[#0B0B0B]">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="bottleneck" className="label-mono">Biggest time drain</label>
                    <select
                      id="bottleneck"
                      name="bottleneck"
                      value={form.bottleneck}
                      onChange={set("bottleneck")}
                      className={`${inputBase} mt-2 appearance-none`}
                    >
                      <option value="" className="bg-[#0B0B0B]">Select one</option>
                      {BOTTLENECKS.map((b) => (
                        <option key={b} value={b} className="bg-[#0B0B0B]">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="label-mono">Anything else</label>
                  <textarea
                    id="message"
                      name="message"
                    rows={4}
                    value={form.message}
                    onChange={set("message")}
                    className="mt-2 w-full resize-none border border-white/15 bg-white/[0.03] px-4 py-3 text-[14px] text-white placeholder:text-white/30 transition-colors focus:border-primary/70 focus:outline-none"
                    placeholder="What does a normal week look like?"
                  />
                </div>

                <label htmlFor="sms-consent" className="flex cursor-pointer items-start gap-3 text-[11.5px] leading-relaxed text-white/45">
                  <input
                    id="sms-consent"
                    name="sms_consent"
                    type="checkbox"
                    value={SMS_CONSENT}
                    checked={form.smsConsent}
                    onChange={(e) => setForm((f) => ({ ...f, smsConsent: e.target.checked }))}
                    className="mt-[3px] h-4 w-4 shrink-0 accent-[#FF1F1F]"
                  />
                  <span>
                    <span>Optional: </span>
                    {SMS_CONSENT}
                  </span>
                </label>

                {slow && (
                  <p role="status" className="text-[13px] leading-relaxed text-white/70">
                    Still sending. This can take a minute or two, so please keep this page open. In a hurry? Email{" "}
                    <a href="mailto:bryan@hyper9media.com" className="text-white underline underline-offset-4">
                      bryan@hyper9media.com
                    </a>
                    .
                  </p>
                )}

                {error && <p role="alert" className="text-[13px] text-primary">{error}</p>}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 inline-flex h-14 w-full items-center justify-center gap-2 bg-primary font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending
                    </>
                  ) : (
                    "Request the audit"
                  )}
                </button>

                <p className="text-[11.5px] leading-relaxed text-white/30">
                  We use this to prepare your audit and reply. No lists, no spam. See our{" "}
                  <Link to="/privacy" className="text-white/50 underline underline-offset-4 hover:text-white">
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link to="/terms" className="text-white/50 underline underline-offset-4 hover:text-white">
                    Terms
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}