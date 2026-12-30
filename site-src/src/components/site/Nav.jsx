import { useEffect, useState } from "react";
import { Link } from "@/lib/Link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { label: "The problem", hash: "problem" },
  { label: "What we do", hash: "automations" },
  { label: "How it works", hash: "process" },
  { label: "FAQ", hash: "faq" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-white/10 bg-[#0A0A0A]/85 backdrop-blur-xl" : "border-transparent bg-[#0A0A0A]/40 backdrop-blur-sm"
      }`}
    >
      <div className="shell flex h-[76px] items-center lg:h-28 justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            hash="contact"
            className="hidden h-11 items-center gap-2 bg-primary px-6 font-heading text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] transition-colors hover:bg-white sm:inline-flex"
          >
            Find my missed jobs
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-[76px] z-40 h-[calc(100vh-76px)] border-t border-white/10 bg-[#0A0A0A] lg:hidden">
          <nav className="shell flex flex-col gap-1 py-8" aria-label="Mobile">
            {LINKS.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 font-heading text-2xl uppercase tracking-tight text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="contact"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex h-14 items-center justify-center bg-primary font-heading text-sm font-semibold uppercase tracking-[0.14em] text-[#0A0A0A]"
            >
              Find my missed jobs
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}