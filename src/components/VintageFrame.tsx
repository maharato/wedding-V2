import React from "react";

/**
 * Vintage gold ornamental corner & double-line frame with 100% transparent center.
 * Uses modular corner/edge SVGs so it scales cleanly on any mobile or desktop aspect ratio
 * without distorting corners or causing scroll lag.
 */
function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Double-line outer & inner corner rails */}
      <path
        d="M96 10 H44 C31 10 25 18 19 25 C13 31 10 38 10 48 V96"
        stroke="#9E8356"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M96 15 H46 C35 15 29 22 24 28 C18 34 15 40 15 50 V96"
        stroke="#9E8356"
        strokeWidth="0.8"
        strokeLinecap="round"
      />

      {/* Diagonal corner floral fan & leaves */}
      <path
        d="M11 11 C18 14 23 20 26 27 C20 24 14 19 11 11 Z"
        fill="#9E8356"
      />
      <path
        d="M8 18 C14 20 19 24 21 30 C15 28 10 23 8 18 Z"
        fill="#9E8356"
        fillOpacity="0.88"
      />
      <path
        d="M18 8 C20 14 24 19 30 21 C28 15 23 10 18 8 Z"
        fill="#9E8356"
        fillOpacity="0.88"
      />

      {/* Graceful curling scroll tendrils */}
      <path
        d="M27 27 C34 17 44 13 51 17 C55 19 54 25 49 25 C46 25 45 22 47 20"
        stroke="#9E8356"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M27 27 C17 34 13 44 17 51 C19 55 25 54 25 49 C25 46 22 45 20 47"
        stroke="#9E8356"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Outer scalloped accent */}
      <path
        d="M12 36 C6 33 5 26 10 22"
        stroke="#9E8356"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M36 12 C33 6 26 5 22 10"
        stroke="#9E8356"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* Delicate ornamental dots */}
      <circle cx="8" cy="8" r="1.6" fill="#9E8356" />
      <circle cx="38" cy="7" r="1.2" fill="#9E8356" />
      <circle cx="7" cy="38" r="1.2" fill="#9E8356" />
      <circle cx="58" cy="7" r="1" fill="#9E8356" />
      <circle cx="7" cy="58" r="1" fill="#9E8356" />
    </svg>
  );
}

function EdgeFleuron({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Center diamond/fleur-de-lis motif */}
      <path
        d="M40 3 C42.5 9 43.5 13 40 19 C36.5 13 37.5 9 40 3 Z"
        fill="#9E8356"
      />
      <path
        d="M40 19 C41.8 22 41.8 24.5 40 26.5 C38.2 24.5 38.2 22 40 19 Z"
        fill="#9E8356"
      />
      {/* Symmetrical side scrolls */}
      <path
        d="M38 14 C32 9 24 10 22 15 C21 18 24 20 26 18 C27.5 16.5 26 14.5 24.5 15"
        stroke="#9E8356"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M42 14 C48 9 56 10 58 15 C59 18 56 20 54 18 C52.5 16.5 54 14.5 55.5 15"
        stroke="#9E8356"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Flanking dots */}
      <circle cx="15" cy="14" r="1.3" fill="#9E8356" />
      <circle cx="10" cy="14" r="0.9" fill="#9E8356" />
      <circle cx="65" cy="14" r="1.3" fill="#9E8356" />
      <circle cx="70" cy="14" r="0.9" fill="#9E8356" />
    </svg>
  );
}

export function VintageFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto max-w-xl ${className}`}>
      {/* Transparent ornamental frame overlay layered cleanly on top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
      >
        {/* Connecting straight double-line borders between corners */}
        {/* Top border */}
        <span className="absolute left-[72px] right-[72px] top-[7px] h-[1.5px] bg-[#9E8356]" />
        <span className="absolute left-[72px] right-[72px] top-[11px] h-[0.75px] bg-[#9E8356]/85" />
        {/* Bottom border */}
        <span className="absolute bottom-[7px] left-[72px] right-[72px] h-[1.5px] bg-[#9E8356]" />
        <span className="absolute bottom-[11px] left-[72px] right-[72px] h-[0.75px] bg-[#9E8356]/85" />
        {/* Left border */}
        <span className="absolute bottom-[72px] left-[7px] top-[72px] w-[1.5px] bg-[#9E8356]" />
        <span className="absolute bottom-[72px] left-[11px] top-[72px] w-[0.75px] bg-[#9E8356]/85" />
        {/* Right border */}
        <span className="absolute bottom-[72px] right-[7px] top-[72px] w-[1.5px] bg-[#9E8356]" />
        <span className="absolute bottom-[72px] right-[11px] top-[72px] w-[0.75px] bg-[#9E8356]/85" />

        {/* 4 Corner Flourishes */}
        <CornerFlourish className="absolute left-0 top-0 h-[72px] w-[72px]" />
        <CornerFlourish className="absolute right-0 top-0 h-[72px] w-[72px] -scale-x-100" />
        <CornerFlourish className="absolute bottom-0 left-0 h-[72px] w-[72px] -scale-y-100" />
        <CornerFlourish className="absolute bottom-0 right-0 h-[72px] w-[72px] -scale-x-100 -scale-y-100" />

        {/* 4 Mid-Edge Fleurons (masked cleanly over the line gap) */}
        <EdgeFleuron className="absolute left-1/2 top-0 h-6 w-16 -translate-x-1/2" />
        <EdgeFleuron className="absolute bottom-0 left-1/2 h-6 w-16 -translate-x-1/2 -scale-y-100" />
        <EdgeFleuron className="absolute left-0 top-1/2 h-6 w-16 -translate-x-[22px] -translate-y-1/2 -rotate-90" />
        <EdgeFleuron className="absolute right-0 top-1/2 h-6 w-16 -translate-y-1/2 translate-x-[22px] rotate-90" />
      </div>

      {/* Form content centered cleanly inside the border */}
      <div className="relative z-[5] px-10 py-12 md:px-14 md:py-14">{children}</div>
    </div>
  );
}
