"use client";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { wedding, dateLabel, timeLabel } from "@/config/wedding";
import { Countdown } from "./Countdown";
import { SaveTheDate } from "./SaveTheDate";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * `entered` flips true at 2.2s of the envelope sequence. Delays below are relative to that moment, so they land at:
 *   +400ms  (2.6s)  bismillah + verse
 *   +750ms  (2.95s) invitation line + couple names
 *   +1100ms (3.3s)  countdown, date, time, calendar link
 * The embossed frame itself settles in via the paper layer (see globals.css).
 */
export function HeroSection({ entered = true }: { entered?: boolean }) {
  const reduce = useReducedMotion();
  const stage = (delay: number, duration: number, y: number): Variants => ({
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.01 : duration, delay: reduce ? 0 : delay, ease: EASE } },
  });
  const verseIn = stage(0.4, 1.1, 12);
  const namesIn = stage(0.75, 1.1, 12);
  const detailsIn = stage(1.1, 1.0, 0);
  const scrollIn = stage(1.1, 1.0, 0);
  const state = entered ? "show" : "hidden";
  const { couple, texts } = wedding;

  return (
    <header className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-14 pb-12 pt-28 text-center sm:pt-32">
      <div className="relative z-10 mx-auto flex max-w-sm flex-col items-center gap-3.5 sm:max-w-md">
        {/* Bismillah + Quranic verse */}
        <motion.div variants={verseIn} initial="hidden" animate={state} className="flex flex-col items-center gap-3.5">
          <p className="font-quran text-[0.8rem] text-[#6E5F4F]">{texts.bismillah}</p>
          <figure className="max-w-xs sm:max-w-sm">
            <blockquote className="font-quran text-[clamp(0.8rem,3.6vw,0.95rem)] leading-relaxed text-[#3E352F]">
              <span className="block">«{texts.verseLines[0]}</span>
              <span className="block">{texts.verseLines[1]}»</span>
            </blockquote>
            <figcaption className="mt-1.5 text-[11px] text-[#6E5F4F]">{texts.verseSource}</figcaption>
          </figure>
        </motion.div>

        {/* Invitation line + couple names */}
        <motion.div variants={namesIn} initial="hidden" animate={state} className="flex w-full flex-col items-center gap-3.5">
          <p className="font-quran text-sm text-[#6E5F4F] md:text-base">نتشرف بدعوتكم لحضور حفل زفاف</p>
          <h1
            dir="rtl"
            className="mx-auto mt-0.5 w-full whitespace-nowrap text-center font-display text-[clamp(2rem,9.6vw,2.25rem)] font-bold leading-[1.3] text-[#3E352F] sm:text-[2.65rem] md:text-[3.35rem]"
            aria-label={`${couple.groomLatin} and ${couple.brideLatin}`}
          >
            {`${couple.groom} و ${couple.bride}`}
          </h1>
        </motion.div>

        {/* Countdown, date, time, calendar */}
        <motion.div variants={detailsIn} initial="hidden" animate={state} className="mt-0.5 flex w-full flex-col items-center gap-3.5">
          <Countdown />
          <div className="flex flex-col items-center">
            <p className="font-display text-lg tabular-nums text-[#3E352F] md:text-xl">{dateLabel}</p>
            <p className="mt-0.5 text-xs tabular-nums text-[#6E5F4F]">الساعة {timeLabel}</p>
            <SaveTheDate />
            <motion.button
              type="button"
              variants={scrollIn}
              initial="hidden"
              animate={state}
              onClick={() => document.getElementById("timeline")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })}
              className="mx-auto mt-6 flex w-fit cursor-pointer flex-col items-center bg-transparent p-0 text-[#6E5F4F] transition-opacity duration-200 hover:opacity-75"
              aria-label="Scroll down to the Wedding Program"
            >
              <span dir="ltr" className="scroll-indicator-label font-latin text-[10px] uppercase tracking-[0.28em] sm:text-[11px]">
                SCROLL DOWN
              </span>
              <span aria-hidden="true" className="scroll-indicator-line mt-2.5 h-10 w-px bg-[linear-gradient(to_bottom,#9E8356_0%,rgba(158,131,86,0.35)_60%,transparent_100%)]" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
