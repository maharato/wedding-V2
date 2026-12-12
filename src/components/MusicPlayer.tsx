"use client";
import React, { useEffect, useImperativeHandle, useRef, useState } from "react";
import { wedding } from "@/config/wedding";

export interface MusicPlayerHandle {
  play: () => void;
}

const TARGET_VOLUME = 0.45;

export const MusicPlayer = React.forwardRef<MusicPlayerHandle>(function MusicPlayer(_, ref) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const raf = useRef(0);
  const [playing, setPlaying] = useState(false);

  const fadeTo = (to: number, ms: number, done?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    cancelAnimationFrame(raf.current);
    const from = audio.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * p));
      if (p < 1) raf.current = requestAnimationFrame(step);
      else done?.();
    };
    raf.current = requestAnimationFrame(step);
  };

  const startPlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        setPlaying(true);
        fadeTo(TARGET_VOLUME, 2500);
      })
      .catch(() => {
        /* Autoplay blocked or audio file missing: stay silent */
      });
  };

  const stopPlayback = () => {
    setPlaying(false);
    fadeTo(0, 350, () => audioRef.current?.pause());
  };

  useImperativeHandle(ref, () => ({ play: startPlayback }));
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const label = playing ? `كتم الموسيقى (${wedding.music.title})` : `تشغيل الموسيقى (${wedding.music.title})`;

  return (
    <>
      <audio ref={audioRef} src={wedding.music.src} loop preload="auto" />
      <button
        type="button"
        onClick={playing ? stopPlayback : startPlayback}
        aria-label={label}
        aria-pressed={playing}
        title={wedding.music.title}
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-[#9E8356] bg-[#F4EDE2]/85 backdrop-blur-[4px] transition-colors duration-200 hover:bg-[#F4EDE2]"
      >
        <span aria-hidden="true" className={`eq ${playing ? "eq-on" : ""}`}>
          <i /><i /><i />
        </span>
      </button>
    </>
  );
});
