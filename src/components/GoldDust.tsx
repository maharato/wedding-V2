"use client";
import { useEffect, useState } from "react";

const COUNT = 18;
/** Deterministic pseudo-random so every load looks the same. */
const rnd = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Slow-rising warm gold specks over the paper. Purely decorative. */
export function GoldDust({ active }: { active: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div aria-hidden="true" className="gold-dust" data-active={active}>
      {Array.from({ length: COUNT }, (_, i) => {
        const size = 2 + rnd(i + 3) * 2;
        return (
          <i
            key={i}
            style={{
              left: `${(rnd(i + 1) * 100).toFixed(1)}%`,
              width: `${size.toFixed(1)}px`,
              height: `${size.toFixed(1)}px`,
              ["--o" as string]: (0.25 + rnd(i + 7) * 0.2).toFixed(2),
              ["--sway" as string]: `${((rnd(i + 11) - 0.5) * 60).toFixed(0)}px`,
              animationDuration: `${(18 + rnd(i + 5) * 14).toFixed(1)}s`,
              animationDelay: `-${(rnd(i + 9) * 32).toFixed(1)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
