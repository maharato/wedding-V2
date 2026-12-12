import { cn } from "@/lib/cn";

export function Flower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("text-gold", className)} fill="none">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="32" cy="17" rx="7" ry="13" transform={`rotate(${a} 32 32)`} fill="currentColor" fillOpacity=".16" stroke="currentColor" strokeWidth=".9" />
      ))}
      <circle cx="32" cy="32" r="3.5" fill="currentColor" />
    </svg>
  );
}

/** Hairline - flower - hairline */
export function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("mx-auto flex w-56 items-center gap-3 text-gold", className)}>
      <span className="h-px flex-1 bg-gradient-to-l from-gold/70 to-transparent" />
      <Flower className="h-6 w-6" />
      <span className="h-px flex-1 bg-gradient-to-r from-gold/70 to-transparent" />
    </div>
  );
}

/** Botanical sprig used for corner decoration. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 320" aria-hidden className={cn("text-gold", className)} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
      <path d="M200 10 C 150 60, 120 140, 70 310" />
      {[[168, 48, -40], [150, 88, 35], [136, 128, -45], [118, 170, 38], [100, 214, -42], [86, 256, 36]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="24" transform={`rotate(${r} ${x} ${y})`} fill="currentColor" fillOpacity=".12" />
      ))}
      <g transform="translate(206 18)"><circle r="10" fill="currentColor" fillOpacity=".15" /><circle r="3" fill="currentColor" /></g>
    </svg>
  );
}
