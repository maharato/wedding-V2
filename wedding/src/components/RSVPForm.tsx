"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { wedding, deadlineLabel } from "@/config/wedding";
import { attendanceOptions, validate, type Attendance } from "@/lib/rsvp";
import { Section } from "./Section";
import { VintageFrame } from "./VintageFrame";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Status = "idle" | "loading" | "success" | "error";
const STORAGE_KEY = "rsvp-submitted";
const field = "mt-2 w-full rounded-none border-0 border-b border-[#B8A78E]/70 bg-transparent px-0 py-2 min-h-10 text-[#3E352F] placeholder:text-[#6E5F4F]/70 transition-colors duration-200 focus:border-[#5C4936] focus:outline-none aria-[invalid=true]:border-[#9B3B2E] disabled:opacity-60";

export function RSVPForm() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<Attendance | "">("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [already, setAlready] = useState(false);
  const [thanksName, setThanksName] = useState("");
  const lock = useRef(false);

  const closed = Date.now() > new Date(wedding.rsvp.deadlineISO).getTime();

  useEffect(() => {
    try { if (localStorage.getItem(STORAGE_KEY)) setAlready(true); } catch { /* storage unavailable */ }
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (lock.current || status === "loading") return;
    const v = validate({ name, attendance: attendance as Attendance, message });
    setErrors(v);
    if (Object.keys(v).length) return;

    lock.current = true;
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attendance, message, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || "An unexpected error occurred.");
      }
      try { localStorage.setItem(STORAGE_KEY, "1"); } catch { /* ignore */ }
      setThanksName(name.trim());
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Could not send your response. Please try again.");
      setStatus("error");
      lock.current = false;
    }
  }

  let content: React.ReactNode;
  if (status === "success") {
    content = (
      <div role="status" className="animate-fade-in py-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#9E8356] text-[#9E8356]"><Check strokeWidth={1.5} /></span>
        <p dir="rtl" className="mt-5 font-quran text-2xl leading-loose text-[#3E352F]">
          شكرًا لك <bdi className="font-bold">{thanksName}</bdi> — {wedding.rsvp.successMessage}
        </p>
        <div aria-hidden className="mx-auto my-3 flex max-w-[160px] items-center gap-3">
          <span className="h-px flex-1 bg-[#B8A78E]" /><span className="text-[8px] text-[#9E8356]">◆</span><span className="h-px flex-1 bg-[#B8A78E]" />
        </div>
        <p dir="ltr" lang="en" className="font-latin text-lg italic leading-snug text-[#6E5F4F]">Thank you, <bdi>{thanksName}</bdi> — {wedding.rsvp.successMessageEn}.</p>
      </div>
    );
  } else if (closed) {
    content = <p className="py-8 text-center text-muted">انتهى موعد تأكيد الحضور في {deadlineLabel}. للتواصل معنا، راسلونا مباشرة.</p>;
  } else if (already) {
    content = (
      <div className="py-8 text-center text-muted">
        <p>سبق أن أرسلتم ردّكم من هذا الجهاز، شكرًا لكم.</p>
        <button type="button" onClick={() => setAlready(false)} className="mt-3 min-h-12 px-4 text-gold-deep underline underline-offset-4">إرسال رد لضيف آخر</button>
      </div>
    );
  } else {
    content = (
      <div dir="ltr">
        <form onSubmit={onSubmit} noValidate className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="text-sm text-[#6E5F4F]">
              Your Name <span aria-hidden className="text-[#6E5F4F]">*</span>
            </label>
            <input
              id="name" name="name" autoComplete="name" value={name}
              onChange={(e) => setName(e.target.value)} maxLength={80}
              placeholder="Your full name"
              aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined}
              className={field} disabled={status === "loading"}
            />
            {errors.name && <p id="name-err" role="alert" className="animate-fade-in mt-1.5 text-sm text-[#9B3B2E]">{errors.name}</p>}
          </div>

          {/* Attendance */}
          <fieldset aria-describedby={errors.attendance ? "att-err" : undefined} disabled={status === "loading"}>
            <legend className="text-sm text-[#6E5F4F]">
              Will you attend? <span aria-hidden className="text-[#6E5F4F]">*</span>
            </legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {attendanceOptions.map((o) => (
                <label key={o.value} className="block cursor-pointer">
                  <input type="radio" name="attendance" value={o.value} checked={attendance === o.value} onChange={() => setAttendance(o.value)} className="peer sr-only" />
                  <span className="flex min-h-12 items-center justify-center rounded-sm border border-[#735D40] bg-[#8C7352] px-4 py-2 text-center text-sm text-[#FAF6F0] transition-all duration-[250ms] ease-out peer-checked:scale-[1.02] peer-checked:border-[1.5px] peer-checked:border-[#3E352F] peer-checked:bg-[#5C4936] peer-checked:font-semibold peer-checked:text-[#FAF6F0] peer-checked:ring-2 peer-checked:ring-[#8C7352]/40 peer-checked:hover:bg-[#5C4936] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#5C4936] hover:bg-[#7A6345]">
                    {o.label}
                  </span>
                </label>
              ))}
            </div>
            {errors.attendance && <p id="att-err" role="alert" className="animate-fade-in mt-1.5 text-sm text-[#9B3B2E]">{errors.attendance}</p>}
          </fieldset>

          {/* Message */}
          <div>
            <label htmlFor="message" className="text-sm text-[#6E5F4F]">
              Leave us a message <span className="text-[#6E5F4F]/80">(optional)</span>
            </label>
            <textarea
              id="message" name="message" rows={3} maxLength={500} value={message}
              aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Wishes, blessings, or anything on your mind…"
              className={cn(field, "resize-none")} disabled={status === "loading"}
            />
            {errors.message && <p id="message-err" role="alert" className="animate-fade-in mt-1.5 text-sm text-[#9B3B2E]">{errors.message}</p>}
          </div>

          {/* Honeypot */}
          <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
            <label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
          </div>

          {status === "error" && (
            <p role="alert" className="animate-fade-in rounded-sm border border-[#9B3B2E]/30 bg-transparent px-4 py-3 text-sm text-[#9B3B2E]">{serverError}</p>
          )}

          <button
            type="submit" disabled={status === "loading"}
            className="flex w-full items-center justify-center gap-2 rounded border border-[#4A3B2B] bg-[#5C4936] px-8 py-3 font-medium text-[#FAF6F0] transition-all duration-200 hover:bg-[#4A3B2B] active:scale-[0.99] active:bg-[#4A3B2B] disabled:opacity-60"
          >
            {status === "loading"
              ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</>
              : <>Submit</>
            }
          </button>
        </form>
      </div>
    );
  }

  return (
    <Section id="rsvp" hideKicker hideTitle hideDivider>
      <Reveal className="text-center">
        <p className="mb-3 text-balance font-display text-[19px] font-medium leading-relaxed text-[#3E352F] md:text-[22px]">
          {wedding.texts.rsvpInvitation}
        </p>
        {/* Tapered gold hairlines flanking a diamond, matching the Wedding Program divider */}
        <div aria-hidden="true" dir="ltr" className="mx-auto mb-5 flex items-center justify-center gap-3">
          <span className="h-px w-[70px] bg-gradient-to-r from-transparent to-[#9E8356]" />
          <span className="text-[10px] leading-none text-[#9E8356]">◆</span>
          <span className="h-px w-[70px] bg-gradient-to-l from-transparent to-[#9E8356]" />
        </div>
      </Reveal>
      <Reveal><VintageFrame>{content}</VintageFrame></Reveal>
    </Section>
  );
}
