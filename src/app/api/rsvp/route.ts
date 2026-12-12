import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { wedding } from "@/config/wedding";
import { attendanceOptions, validate, type RSVPPayload } from "@/lib/rsvp";

export const runtime = "nodejs";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendEmailNotification(row: {
  name: string;
  attendance: string;
  message: string | null;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from = process.env.RSVP_FROM_EMAIL || "Wedding RSVP <onboarding@resend.dev>";
  const attLabel =
    attendanceOptions.find((o) => o.value === row.attendance)?.label ?? row.attendance;

  const html = `
    <div style="font-family: Georgia, serif; color: #3E352F; background: #FAF8F5; padding: 24px; border: 1px solid #B8A78E;">
      <h2 style="margin: 0 0 12px; color: #3E352F;">New Wedding RSVP — Ahmed &amp; Nouran</h2>
      <p style="margin: 6px 0;"><strong>Guest Name:</strong> ${escapeHtml(row.name)}</p>
      <p style="margin: 6px 0;"><strong>Attendance:</strong> ${escapeHtml(attLabel)}</p>
      <p style="margin: 6px 0;"><strong>Message:</strong> ${
        row.message ? escapeHtml(row.message) : "<em>No message</em>"
      }</p>
    </div>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [...wedding.rsvp.notifyEmails],
      subject: `RSVP: ${row.name} (${attLabel})`,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend ${res.status}: ${errText}`);
  }
  return true;
}

export async function POST(req: Request) {
  let body: Partial<RSVPPayload>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 }); }

  if (body.website) return NextResponse.json({ ok: true }); // honeypot: silently drop bots

  if (Date.now() > new Date(wedding.rsvp.deadlineISO).getTime())
    return NextResponse.json({ error: "انتهى موعد تأكيد الحضور." }, { status: 410 });

  const errors = validate(body);
  if (Object.keys(errors).length) return NextResponse.json({ error: "تحقق من البيانات.", errors }, { status: 422 });

  const row = { name: body.name!.trim(), attendance: body.attendance!, message: (body.message ?? "").trim() || null };
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const hasResend = !!process.env.RESEND_API_KEY;

  try {
    if (url && key) {
      const res = await fetch(`${url}/rest/v1/rsvps`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(row),
      });
      if (!res.ok) throw new Error(`Supabase ${res.status}`);
    } else if (process.env.NODE_ENV !== "production") {
      const dir = path.join(process.cwd(), "data");
      await fs.mkdir(dir, { recursive: true });
      await fs.appendFile(path.join(dir, "rsvps.jsonl"), JSON.stringify({ ...row, at: new Date().toISOString() }) + "\n");
    } else if (!hasResend) {
      return NextResponse.json({ error: "تعذّر حفظ الرد: خدمة البريد أو قاعدة البيانات غير مُهيّأة." }, { status: 503 });
    }

    if (hasResend) {
      await sendEmailNotification(row);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("RSVP save/email failed", err);
    return NextResponse.json({ error: "تعذّر إرسال ردّكم الآن. حاولوا مرة أخرى بعد قليل." }, { status: 500 });
  }
}
