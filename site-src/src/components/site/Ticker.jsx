const ITEMS = [
  "Every call and form answered",
  "Lead response goal: under 60 seconds",
  "Homeowners qualified before you drive",
  "Design consults on your calendar",
  "Quote follow-up that never forgets",
  "Reminders before every visit",
  "Reviews asked for after every job",
  "Every inquiry in one view",
];

export default function Ticker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#080808] py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#080808] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#080808] to-transparent" />
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
            <span className="h-1 w-1 shrink-0 bg-primary" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}