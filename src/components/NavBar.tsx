"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const links = [
  { href: "#details",  label: "التفاصيل" },
  { href: "#timeline", label: "البرنامج" },
  { href: "#rsvp",     label: "الحضور" },
];

export function NavBar() {
  const [show, setShow] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Zero-scroll-listener sentinel covering top 60vh */}
      <div
        ref={sentinelRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-[60svh] w-px opacity-0"
      />
      <nav
        aria-label="التنقل الرئيسي"
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-sand/60 bg-[#F4EDE2] pt-[env(safe-area-inset-top)] transition-opacity duration-300",
          show ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <ul className="mx-auto flex max-w-lg items-center justify-between px-4">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="flex min-h-12 items-center px-2.5 text-sm text-[#6E5F4F] transition-colors hover:text-[#3E352F] sm:px-4">{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
