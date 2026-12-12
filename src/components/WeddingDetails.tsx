import { CalendarDays, Clock, MapPin } from "lucide-react";
import { wedding, dateLabel, timeLabel } from "@/config/wedding";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function WeddingDetails() {
  const { venue } = wedding;
  return (
    <Section id="details" title="موعد ومكان الفرح" hideKicker hideDivider>
      <Reveal>
        {/* 3-Column Horizontal Info Row (Location | Date | Time) */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-8 text-center text-[#3E352F] md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-5">
          {/* Column 1: Location */}
          <div className="flex flex-col items-center gap-2">
            <MapPin className="h-5 w-5 text-[#9E8356]" strokeWidth={1.25} aria-hidden />
            <h3 className="font-display text-xl text-[#3E352F]">{venue.name}</h3>
          </div>

          {/* Vertical Divider */}
          <div aria-hidden className="mx-auto h-px w-16 bg-[#B8A78E] md:h-16 md:w-px" />

          {/* Column 2: Date */}
          <div className="flex flex-col items-center gap-2">
            <CalendarDays className="h-5 w-5 text-[#9E8356]" strokeWidth={1.25} aria-hidden />
            <p className="font-display text-xl tabular-nums text-[#3E352F]">{dateLabel}</p>
          </div>

          {/* Vertical Divider */}
          <div aria-hidden className="mx-auto h-px w-16 bg-[#B8A78E] md:h-16 md:w-px" />

          {/* Column 3: Time */}
          <div className="flex flex-col items-center gap-2">
            <Clock className="h-5 w-5 text-[#9E8356]" strokeWidth={1.25} aria-hidden />
            <p className="font-display text-xl tabular-nums text-[#3E352F]">الساعة {timeLabel}</p>
          </div>
        </div>
      </Reveal>

      {/* Map */}
      <Reveal delay={0.1}>
        {/* Google Map Directly Below the 3-Column Row */}
        <div className="mt-8 text-center">
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2.5 inline-flex items-center justify-center gap-2 py-1.5 text-sm text-[#6E5F4F] underline decoration-[#B8A78E] underline-offset-4 transition-colors hover:text-[#3E352F] hover:decoration-[#3E352F]"
          >
            افتح في الخريطة
            <span className="sr-only">(يفتح في نافذة جديدة)</span>
          </a>
          <div className="mx-auto h-[185px] w-[82%] max-w-[320px] overflow-hidden rounded-md border border-[#B8A78E] shadow-xs">
            <iframe
              src={venue.embedUrl}
              className="block h-full w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="موقع القاعة على الخريطة"
            />
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
