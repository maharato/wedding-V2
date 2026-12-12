"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { wedding } from "@/config/wedding";
import { Section } from "./Section";
import { cn } from "@/lib/cn";

const shapes = ["aspect-[3/4]", "aspect-square", "aspect-square", "aspect-[3/4]", "aspect-[3/4]", "aspect-square"];

export function PhotoGallery() {
  const photos = wedding.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [failed, setFailed] = useState<Set<number>>(new Set());
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);
  const close = useCallback(() => { setOpen(null); trigger.current?.focus(); }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // RTL: left arrow = next visually
      if (e.key === "ArrowLeft") go(1);
      if (e.key === "ArrowRight") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, go, close]);

  const onError = (i: number) => setFailed((s) => new Set(s).add(i));

  return (
    <Section id="gallery" kicker="ذكريات" title="لحظاتنا" tone="cream">
      {photos.length === 0 ? (
        <p className="text-center text-muted">سنضيف الصور هنا قريبًا.</p>
      ) : (
        <ul className="grid grid-cols-2 items-start gap-3 md:grid-cols-3 md:gap-5">
          {photos.map((p, i) => (
            <li key={p.src} className={cn(i % 3 === 1 && "md:mt-10")}>
              <button
                type="button"
                onClick={(e) => { trigger.current = e.currentTarget; setOpen(i); }}
                aria-label={`افتح الصورة: ${p.alt}`}
                className={cn("group relative block w-full overflow-hidden rounded-sm bg-sand", shapes[i % shapes.length])}
              >
                {failed.has(i) ? null : (
                  <Image
                    src={p.src} alt={p.alt} fill sizes="(min-width:768px) 28vw, 46vw" onError={() => onError(i)}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                )}
                <span aria-hidden className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="معرض الصور"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            onClick={close}
          >
            <button ref={closeRef} onClick={close} aria-label="إغلاق" className="absolute end-3 top-3 flex h-12 w-12 items-center justify-center rounded-full text-ivory hover:bg-ivory/10"><X /></button>
            {/* RTL: ChevronLeft = next, ChevronRight = previous */}
            <button onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="الصورة السابقة" className="absolute end-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 md:end-6"><ChevronRight /></button>
            <button onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="الصورة التالية" className="absolute start-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-ivory hover:bg-ivory/10 md:start-6"><ChevronLeft /></button>
            <AnimatePresence mode="wait">
              <motion.div
                key={open} onClick={(e) => e.stopPropagation()}
                className="relative h-[78svh] w-full max-w-3xl"
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
              >
                <Image src={photos[open].src} alt={photos[open].alt} fill sizes="(min-width:768px) 768px, 100vw" className="object-contain" priority />
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-4 text-sm text-sand" aria-live="polite">{open + 1} / {photos.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
