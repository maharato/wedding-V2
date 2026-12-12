import { Camera, Music, PenTool } from "lucide-react";
import { Reveal } from "./Reveal";

function RingsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="9.5" cy="14" r="5" />
      <circle cx="14.5" cy="14" r="5" />
      <path d="M12 6.5 L12 4.5 M9 7.2 L8 5.5 M15 7.2 L16 5.5" />
    </svg>
  );
}

function ClocheIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 6a2 2 0 1 0 0-3 2 2 0 0 0 0 3Z" />
      <path d="M4 17a8 8 0 0 1 16 0" />
      <path d="M2 17h20" />
      <path d="M4 19.5h16" />
    </svg>
  );
}

const program = [
  { time: "7:00", period: "PM", title: "Soft Background Music", Icon: Music },
  { time: "7:30", period: "PM", title: "Wedding Zaffa", Icon: RingsIcon },
  { time: "8:00", period: "PM", title: "Katb Ketab Ceremony", Icon: PenTool },
  { time: "8:30", period: "PM", title: "Photography Session", Icon: Camera },
  { time: "9:00", period: "PM", title: "Dinner", Icon: ClocheIcon },
] as const;

export function WeddingTimeline() {
  return (
    <section id="timeline" aria-labelledby="timeline-title" className="scroll-mt-14 px-6 py-8 sm:px-8 md:py-12">
      <Reveal y={0}>
      <div
        dir="ltr"
        className="mx-auto max-w-md border border-[#B8A78E] px-5 py-10 text-center sm:px-8"
      >
        {/* Heading */}
        <h2
          id="timeline-title"
          className="font-latin text-2xl font-normal tracking-wide text-[#3E352F] sm:text-3xl"
        >
          Wedding Program
        </h2>

        {/* Thin gold divider with center diamond */}
        <div aria-hidden="true" className="mx-auto mt-3 flex max-w-[240px] items-center gap-3">
          <span className="h-px flex-1 bg-[#B8A78E]" />
          <span className="text-[10px] text-[#9E8356]">◆</span>
          <span className="h-px flex-1 bg-[#B8A78E]" />
        </div>

        {/* Subtitle */}
        <p className="mt-3 font-latin text-[11px] uppercase tracking-[0.22em] text-[#6E5F4F]">
          THE BEGINNING OF FOREVER
        </p>

        {/* 5 Schedule Rows */}
        <ol className="mt-8 space-y-6">
          {program.map(({ time, period, title, Icon }, i) => (
            <li key={title}>
             <Reveal
              delay={i * 0.09}
              className="grid grid-cols-[3.5rem_auto_1fr] items-center gap-x-3 text-left sm:grid-cols-[4.25rem_auto_1fr] sm:gap-x-4"
             >
              {/* Column 1: Time */}
              <div className="text-center leading-none">
                <span className="block font-latin text-xl tabular-nums text-[#3E352F]">{time}</span>
                <span className="mt-0.5 block font-latin text-[10px] tracking-widest tabular-nums text-[#6E5F4F]">
                  {period}
                </span>
              </div>

              {/* Column 2: Vertical Divider + Small Icon */}
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-9 w-px bg-[#B8A78E]/75" />
                <Icon className="h-5 w-5 shrink-0 text-[#9E8356]" strokeWidth={1.25} aria-hidden="true" />
              </div>

              {/* Column 3: Event Title */}
              <span className="font-latin text-[15px] italic leading-snug text-[#3E352F] sm:text-lg">
                {title}
              </span>
             </Reveal>
            </li>
          ))}
        </ol>
      </div>
      </Reveal>
    </section>
  );
}
