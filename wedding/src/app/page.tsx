"use client";
import { useEffect, useRef, useState } from "react";
import { EnvelopeLanding } from "@/components/EnvelopeLanding";
import { HeroSection } from "@/components/HeroSection";
import { WeddingDetails } from "@/components/WeddingDetails";
import { WeddingTimeline } from "@/components/WeddingTimeline";
import { RSVPForm } from "@/components/RSVPForm";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import { MusicPlayer, type MusicPlayerHandle } from "@/components/MusicPlayer";
import { GoldDust } from "@/components/GoldDust";

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const musicRef = useRef<MusicPlayerHandle>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    // Hold the paper layer back until the envelope releases it (it then settles in)
    document.documentElement.dataset.splash = "1";
    return () => { delete document.documentElement.dataset.splash; };
  }, []);

  return (
    <>
      {!splashDone && (
        <EnvelopeLanding
          onStartMusic={() => musicRef.current?.play()}
          onRevealCard={() => {
            window.scrollTo(0, 0);
            delete document.documentElement.dataset.splash;
            setEntered(true);
          }}
          onOpen={() => {
            window.scrollTo(0, 0);
            setSplashDone(true);
          }}
        />
      )}

      <MusicPlayer ref={musicRef} />
      <GoldDust active={entered} />

      <div className={splashDone ? undefined : "h-screen overflow-hidden"}>
        <NavBar />
        <main>
          <HeroSection entered={entered} />
          <WeddingDetails />
          <WeddingTimeline />
          <RSVPForm />
        </main>
        <Footer />
      </div>
    </>
  );
}
