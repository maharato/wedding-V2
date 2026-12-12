import { wedding } from "@/config/wedding";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** RFC 5545 line folding: max 75 octets per line, never splitting a UTF-8 character. */
function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (bytes + n > 75) { out.push(cur); cur = " "; bytes = 1; }
    cur += ch;
    bytes += n;
  }
  out.push(cur);
  return out.join("\r\n");
}

/** Valid iCalendar file. Times are written in UTC (19:00 Cairo, UTC+2 in March = 17:00Z) so no VTIMEZONE is needed. */
export function buildIcs(): string {
  const start = new Date(wedding.dateISO);
  const end = new Date(start.getTime() + wedding.durationHours * 3600_000);
  const { couple, venue } = wedding;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ahmed & Nouran//Wedding Invitation//AR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:wedding-${stamp(start)}@ahmed-nouran`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(`زفاف ${couple.groom} و${couple.bride} · ${couple.groomLatin} & ${couple.brideLatin}'s Wedding`)}`,
    `LOCATION:${esc(venue.name)}`,
    `DESCRIPTION:${esc(`7:00 PM – 11:00 PM (Cairo time)\n${venue.mapsUrl}`)}`,
    `URL:${venue.mapsUrl}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Wedding tomorrow",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
