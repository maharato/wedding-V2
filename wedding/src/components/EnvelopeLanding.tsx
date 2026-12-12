"use client";
import React, { useEffect, useRef, useState } from "react";

interface EnvelopeLandingProps {
  /** Fires at 2.2s: the invitation behind the envelope starts its staggered entrance. */
  onRevealCard?: () => void;
  /** Fires at 4.6s: the overlay can be unmounted. */
  onOpen?: () => void;
  /** Fires immediately inside the tap (needed for audio autoplay policies). */
  onStartMusic?: () => void;
}

/** Scalloped upper flap contour (matches the gold-trimmed edge of envelope-cover.jpg) */
const UPPER_FLAP_CLIP =
  "polygon(0% 0%, 100% 0%, 100% 26.2%, 91% 31.4%, 83% 35.4%, 74% 36%, 67% 41.6%, 58% 44.6%, 50% 50.8%, 42% 44.6%, 33% 41.6%, 26% 36%, 17% 35.4%, 9% 31.4%, 0% 26.2%)";

/**
 * Lower pocket: same contour nudged 0.6% upward so it tucks UNDER the flap.
 * The two layers overlap instead of meeting edge-to-edge, so anti-aliasing can never leave a hairline seam.
 */
const LOWER_POCKET_CLIP =
  "polygon(0% 25.6%, 9% 30.8%, 17% 34.8%, 26% 35.4%, 33% 41%, 42% 44%, 50% 50.2%, 58% 44%, 67% 41%, 74% 35.4%, 83% 34.8%, 91% 30.8%, 100% 25.6%, 100% 100%, 0% 100%)";

/** Circular wax-seal cutout aligned at center (50%, 51.3%) on 9:16 portrait */
const WAX_SEAL_CLIP = "ellipse(17% 9.7% at 50% 51.3%)";

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Sequence (ms after tap) */
const T_FLAP = 1000; //  flap hinge + pocket glide begin
const T_REVEAL = 2200; // hero entrance begins, backdrop starts to dissolve
const T_UNMOUNT = 4600; // overlay removed

type Stage = "idle" | "seal" | "split" | "reveal";

export function EnvelopeLanding({ onRevealCard, onOpen, onStartMusic }: EnvelopeLandingProps) {
  const [stage, setStage] = useState<Stage>("idle");
  const [sealHover, setSealHover] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleTap = () => {
    if (stage !== "idle") return;
    const k =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.15 : 1;
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms * k));

    // Stage 1 (0 – 1150ms): seal press, golden radiance, lift & dissolve. Music starts inside the user gesture.
    setStage("seal");
    setSealHover(false);
    onStartMusic?.();

    // Stage 2 (1000 – 3600ms): 3D flap hinge + pocket glide
    at(T_FLAP, () => setStage("split"));

    // Stage 3 (2200 – 4500ms): staggered hero entrance behind the parting envelope
    at(T_REVEAL, () => {
      setStage("reveal");
      onRevealCard?.();
    });

    at(T_UNMOUNT, () => onOpen?.());
  };

  const isSplitting = stage === "split" || stage === "reveal";
  const idle = stage === "idle";

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none"
      style={{ pointerEvents: stage === "reveal" ? "none" : "auto" }}
    >
      {/* Desktop backdrop: embossed paper, vignetted at the edges. Dissolves into the real page paper at stage 3. */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: "#F4EDE2",
          backgroundImage:
            "radial-gradient(circle at center, transparent 40%, rgba(62, 53, 47, 0.12) 100%), url(/bg-embossed.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: stage === "reveal" ? 0 : 1,
          transition: "opacity 1600ms ease-out",
        }}
      />

      <div
        role="button"
        tabIndex={0}
        aria-label="افتح دعوة الزفاف - Tap to open"
        onClick={handleTap}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTap();
          }
        }}
        className="envelope-card cursor-pointer outline-none"
      >
        {/* Resting-on-stationery shadow; lifts away as the envelope opens */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            boxShadow: "0 24px 60px rgba(62, 53, 47, 0.18), 0 4px 16px rgba(158, 131, 86, 0.12)",
            opacity: stage === "reveal" ? 0 : 1,
            transition: "opacity 1400ms ease-out",
          }}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
        >
          {/* The invitation card nestled inside: visible as the flap and pocket part, melts into the page paper as the hero text arrives */}
          <div
            aria-hidden="true"
            className="envelope-card-face absolute inset-0"
            style={{ opacity: stage === "reveal" ? 0 : 1, transition: "opacity 1400ms ease-out" }}
          />

          {/* Lower pocket + "Tap to open" */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: LOWER_POCKET_CLIP,
              willChange: "transform, opacity",
              transform: isSplitting ? "translate3d(0, 105%, 0)" : "translate3d(0, 0, 0)",
              opacity: isSplitting ? 0 : 1,
              transition: `transform 2400ms ${EASE}, opacity 2400ms ${EASE}`,
            }}
          >
            <img src="/envelope-cover.jpg" alt="" className="h-full w-full object-cover object-center" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2"
              style={{ opacity: idle ? 1 : 0, transition: "opacity 400ms ease-out" }}
            >
              <span className="animate-tap-breath block whitespace-nowrap font-latin text-[13px] font-medium tracking-[0.18em] text-[#8C7352] sm:text-[14px]">
                Tap to open
              </span>
            </span>
          </div>

          {/* Upper embossed floral flap (3D hinge upward). The wrapper carries the soft dynamic shadow. */}
          <div
            className={`absolute inset-0 ${isSplitting ? "animate-flap-shadow" : ""}`}
            style={{ perspective: "1400px" }}
          >
            <div
              className="absolute inset-0"
              style={{
                clipPath: UPPER_FLAP_CLIP,
                willChange: "transform",
                transformOrigin: "top center",
                transform: isSplitting ? "rotateX(180deg) translateZ(0)" : "rotateX(0deg) translateZ(0)",
                transition: `transform 2500ms ${EASE}`,
                backfaceVisibility: "hidden",
              }}
            >
              <img
                src="/envelope-cover.jpg"
                alt="دعوة زفاف - اضغط للفتح"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Golden radiance emitted from behind the seal on tap */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-1/2 top-[51.3%] aspect-square w-[62%] rounded-full ${
              idle ? "" : "animate-seal-glow"
            }`}
            style={{
              opacity: 0,
              transform: "translate(-50%, -50%)",
              background:
                "radial-gradient(circle, rgba(255, 228, 150, 0.9) 0%, rgba(214, 170, 92, 0.5) 38%, rgba(214, 170, 92, 0) 70%)",
            }}
          />

          {/* Hover / touch halo around the seal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[51.3%] aspect-square w-[33%] rounded-full"
            style={{
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 28px rgba(184, 150, 90, 0.45)",
              opacity: idle && sealHover ? 1 : 0,
              transition: "opacity 300ms ease-out",
            }}
          />

          {/* Gold wax seal: idle shimmer, hover swell, press-and-dissolve on tap */}
          <div
            className={`absolute inset-0 ${idle ? "" : "animate-seal-press"}`}
            style={{
              clipPath: WAX_SEAL_CLIP,
              willChange: "transform, opacity",
              transformOrigin: "50% 51.3%",
              transform: idle && sealHover ? "scale(1.03)" : "scale(1)",
              opacity: idle ? 1 : 0,
              transition: "transform 300ms ease-out",
            }}
          >
            <img src="/envelope-cover.jpg" alt="" className="h-full w-full object-cover object-center" />
            {idle && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[51.3%] h-[21%] w-[36%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full"
              >
                <div
                  className="animate-wax-shimmer h-full w-full"
                  style={{
                    background:
                      "linear-gradient(105deg, transparent 30%, rgba(255, 250, 225, 0.75) 47%, rgba(255, 214, 128, 0.55) 53%, transparent 70%)",
                  }}
                />
              </div>
            )}
          </div>

          {/* Seal hotspot: drives the hover / touch invitation. Taps still bubble to the envelope. */}
          {idle && (
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[51.3%] aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full"
              onPointerEnter={() => setSealHover(true)}
              onPointerLeave={() => setSealHover(false)}
              onPointerDown={() => setSealHover(true)}
              onPointerCancel={() => setSealHover(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
