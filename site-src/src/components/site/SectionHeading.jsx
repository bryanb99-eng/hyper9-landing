export default function SectionHeading({ index, label, title, intro, align = "left", className = "" }) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"} ${className}`}>
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        {index && <span className="font-mono text-[11px] tracking-[0.2em] text-primary">{index}</span>}
        <span className="h-px w-8 bg-white/20" aria-hidden="true" />
        <span className="label-mono">{label}</span>
      </div>
      <h2 className="mt-6 text-[clamp(1.9rem,4.2vw,3.4rem)] font-medium uppercase text-white">{title}</h2>
      {intro && <p className="mt-5 text-[15px] leading-relaxed text-white/55 sm:text-base">{intro}</p>}
    </div>
  );
}