import { wedding } from "@/config/wedding";
import { Reveal } from "./Reveal";

function formatNumericDate(iso: string) {
  const d = new Date(iso);
  return `${d.getDate()} . ${d.getMonth() + 1} . ${d.getFullYear()}`;
}

export function Footer() {
  const numericDate = formatNumericDate(wedding.dateISO);

  return (
    <footer className="relative overflow-hidden px-8 pb-[calc(3rem+env(safe-area-inset-bottom))] pt-8 text-center">
      <Reveal className="mx-auto max-w-lg">
        {/* Top Row: Date flanked by thin horizontal lines */}
        <div dir="ltr" className="mx-auto flex items-center justify-center gap-3 sm:gap-4">
          <span aria-hidden="true" className="h-px min-w-5 max-w-[80px] flex-1 bg-[#9E8356]" />
          <time
            dateTime={wedding.dateISO}
            className="whitespace-nowrap font-latin text-base tabular-nums tracking-[0.12em] sm:tracking-[0.15em] text-[#6E5F4F] sm:text-lg"
          >
            {numericDate}
          </time>
          <span aria-hidden="true" className="h-px min-w-5 max-w-[80px] flex-1 bg-[#9E8356]" />
        </div>

        {/* Bottom Row: Ornate Arabic calligraphy verse */}
        <p
          dir="rtl"
          className="mt-4 font-thuluth text-2xl leading-relaxed text-[#3E352F] sm:text-3xl"
        >
          وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً
        </p>
      </Reveal>
    </footer>
  );
}
