"use client";
import { useEffect, useState } from "react";
import { wedding } from "@/config/wedding";

function pad(n: number) { return String(n).padStart(2, "0"); }

export function Countdown() {
  const target = new Date(wedding.dateISO).getTime();
  // Start from a fixed value so server and client markup match; the real time is applied right after mount.
  const [diff, setDiff] = useState(0);

  useEffect(() => {
    const tick = () => setDiff(Math.max(0, target - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  const units = [
    { value: days,    label: "يوم" },
    { value: hours,   label: "ساعة" },
    { value: minutes, label: "دقيقة" },
    { value: seconds, label: "ثانية" },
  ];

  return (
    <div
      dir="ltr"
      role="timer"
      aria-label="العد التنازلي للزفاف"
      className="mx-auto grid w-full max-w-[19rem] grid-cols-4"
    >
      {units.map((u, i) => (
        <div
          key={u.label}
          className="flex flex-col items-center justify-center py-1"
          style={i > 0 ? { borderLeft: "1px solid rgba(158, 131, 86, 0.25)" } : undefined}
        >
          <span className="font-display text-xl font-bold leading-none tabular-nums text-[#3E352F] sm:text-2xl">{pad(u.value)}</span>
          <span className="mt-1.5 font-body text-[0.65rem] text-[#6E5F4F] sm:text-[0.7rem]">{u.label}</span>
        </div>
      ))}
    </div>
  );
}
