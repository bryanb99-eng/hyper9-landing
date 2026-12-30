import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/Link";

const HERO_CSS = `
.rising-tile, .rising-tile * { box-sizing: border-box; }
.rising-tile {
  position: relative; width: 100%; height: clamp(620px, 74vw, calc(100svh - 76px));
  overflow: clip; background: #0A0A0A; container-type: inline-size; isolation: isolate;
}
.rising-tile canvas.gl { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.rising-tile .hero {
  position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; justify-content: space-between;
  padding: calc(var(--h-pad-y) * 1cqw) calc(var(--h-pad) * 1cqw);
  pointer-events: none; font-family: var(--font-body); color: var(--t-color);
}
.rising-tile .hero::before, .rising-tile .hero::after {
  content: ""; position: absolute; left: 0; right: 0; z-index: -1; pointer-events: none;
}
.rising-tile .hero::before {
  bottom: 0; height: 58%;
  background: linear-gradient(to top, var(--h-bg) 12%, transparent); opacity: var(--h-glow);
}
.rising-tile .hero::after {
  top: 0; height: 26%;
  background: linear-gradient(to bottom, var(--h-bg), transparent); opacity: calc(var(--h-glow) * 0.7);
}
.rising-tile .hero-block { position: relative; pointer-events: auto; }
.rising-tile .hero-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; }
.rising-tile .eyebrow {
  font-family: var(--font-display); font-size: 12px; letter-spacing: .22em; text-transform: uppercase; color: var(--e-color);
}
.rising-tile .tagline { font-size: 13.5px; margin-top: 9px; color: var(--s-color); max-width: 30ch; line-height: 1.5; }
.rising-tile .status {
  display: flex; align-items: center; gap: 9px; margin-top: 16px;
  font-family: var(--font-mono); font-size: 10.5px; line-height: 1; letter-spacing: .14em;
  text-transform: uppercase; color: var(--s-color);
}
.rising-tile .status .dot {
  width: 7px; height: 7px; border-radius: 50%; background: color-mix(in srgb, var(--s-color) 45%, transparent);
  transition: background .3s, box-shadow .3s;
}
.rising-tile .status.on { color: var(--t-color); }
.rising-tile .status.on .dot { background: var(--e-color); box-shadow: 0 0 10px var(--e-color); }
.rising-tile .specs { display: flex; gap: max(20px, 2.6cqw); }
.rising-tile .specs > div { padding-left: 12px; border-left: 1px solid var(--rule); }
.rising-tile .specs dt {
  font-family: var(--font-mono); font-size: 10px; line-height: 1; letter-spacing: .14em;
  text-transform: uppercase; color: var(--s-color);
}
.rising-tile .specs dd { margin-top: 8px; font-size: 15px; font-weight: 500; letter-spacing: -.01em; color: var(--t-color); }
.rising-tile .hero-bottom {
  display: flex; flex-direction: column; align-items: center; text-align: center;
  gap: calc(var(--strip-gap) * 1cqw);
}
.rising-tile .hero-title {
  display: flex; flex-direction: column; align-items: center;
  font-family: var(--font-heading); font-size: calc(var(--t-fluid) * 1cqw);
  white-space: nowrap; font-weight: var(--t-weight); line-height: var(--t-lead);
  letter-spacing: var(--t-track); text-transform: uppercase; color: var(--t-color);
}
.rising-tile .cta {
  flex: none; display: inline-flex; align-items: center; height: var(--c-h);
  padding: 0 calc(var(--c-h) * .55); border-radius: var(--c-r);
  background: var(--c-bg); color: var(--c-text); text-decoration: none; white-space: nowrap;
  font-family: var(--font-heading); font-weight: 600; font-size: var(--c-fs);
  letter-spacing: .1em; text-transform: uppercase;
  transition: background-color .25s ease, transform .25s ease;
}
.rising-tile .cta:hover { background: #FFFFFF; transform: translateY(-1px); }
.rising-tile .cta:focus-visible { outline: 2px solid var(--t-color); outline-offset: 4px; }
@container (max-width: 760px) {
  .rising-tile .specs { display: none; }
  .rising-tile .hero { padding-bottom: calc(var(--h-pad-bp) * 1cqw); }
  .rising-tile .hero-bottom { gap: 26px; }
  .rising-tile .hero-title { font-size: calc(var(--t-fluid-phone) * 1cqw); }
  .rising-tile .tagline { max-width: 22ch; font-size: 12.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .rising-tile .cta, .rising-tile .status .dot { transition: none; }
}
`;

const SPECS = [
  { k: "Lead response goal", v: "Under 60 sec" },
  { k: "Quote turnaround goal", v: "Same day" },
];

export default function RisingTileHero() {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    let scene = null;
    let cancelled = false;
    let stopWaiting = () => {};

    // Load the 3D scene only once the hero is actually in view (links land straight on the form).
    const seen = new Promise((resolve) => {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          resolve();
        }
      });
      // A link to a section (/#contact) starts at the top, then scrolls: let that settle first.
      const timer = setTimeout(() => io.observe(root), window.location.hash ? 1500 : 0);
      stopWaiting = () => {
        clearTimeout(timer);
        io.disconnect();
      };
    });

    seen
      .then(() => import("./heroScene"))
      .then(({ initHeroScene }) => {
        if (cancelled) return;
        try {
          scene = initHeroScene({ root, canvas, onStatus: setStatus });
        } catch {
          scene = null;
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      stopWaiting();
      scene?.dispose();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="rising-tile"
      aria-labelledby="rt-title"
      style={{
        "--h-glow": 0.78,
        "--h-bg": "#0A0A0A",
        "--h-pad": 5,
        "--h-pad-y": 4.5,
        "--h-pad-bp": 12,
        "--t-fluid": 9.4,
        "--t-fluid-phone": 9.9,
        "--t-weight": 500,
        "--t-track": "-0.03em",
        "--t-lead": 0.9,
        "--t-color": "#FFFFFF",
        "--s-color": "#9C9C9C",
        "--e-color": "#FF1F1F",
        "--rule": "rgba(255,255,255,0.16)",
        "--c-bg": "#FF1F1F",
        "--c-text": "#0A0A0A",
        "--c-h": "56px",
        "--c-fs": "13px",
        "--c-r": "2px",
        "--strip-gap": 2.4,
      }}
    >
      <style>{HERO_CSS}</style>
      <canvas ref={canvasRef} className="gl" aria-hidden="true" />
      <div className="hero">
        <div className="hero-top">
          <div className="hero-block">
            <p className="eyebrow">Hyper9 Media</p>
            <p className="tagline">AI-powered customer acquisition for hardscape contractors. Built for crews, not conference rooms.</p>
            <p className={`status${status ? " on" : ""}`} aria-live="off">
              <span className="dot" />
              <span>{status ? `Zone ${status} · automated` : "System standby"}</span>
            </p>
          </div>
          <dl className="hero-block specs">
            {SPECS.map((s) => (
              <div key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-bottom">
          <h1 className="hero-block hero-title" id="rt-title">
            <span>Stop losing jobs</span>{" "}
            <span>to whoever</span>{" "}
            <span>answers first.</span>
          </h1>
          <Link to="/" hash="contact" className="hero-block cta">
            Book your automation audit
          </Link>
        </div>
      </div>
    </section>
  );
}