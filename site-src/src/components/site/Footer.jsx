import { Link } from "@/lib/Link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070707]">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <Logo className="footer-brand" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/50">
            AI-powered customer acquisition for hardscape contractors. We build the systems that answer the phone, price the job and
            send the invoice, so you can stay on site.
          </p>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-white/30">
            Reclaim the foundation of your time
          </p>
        </div>

        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/35">Explore</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li><Link to="/" hash="problem" className="transition-colors hover:text-white">The problem</Link></li>
            <li><Link to="/" hash="automations" className="transition-colors hover:text-white">Automations</Link></li>
            <li><Link to="/" hash="process" className="transition-colors hover:text-white">How it works</Link></li>
            <li><Link to="/" hash="faq" className="transition-colors hover:text-white">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/35">Start here</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/60">
            <li><Link to="/" hash="contact" className="transition-colors hover:text-white">Book a free audit</Link></li>
            <li><a href="mailto:bryan@hyper9media.com" className="transition-colors hover:text-white">bryan@hyper9media.com</a></li>
            <li><Link to="/terms" className="transition-colors hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Hyper9 Media. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/terms" className="transition-colors hover:text-white/70">Terms &amp; Conditions</Link>
            <Link to="/privacy" className="transition-colors hover:text-white/70">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}