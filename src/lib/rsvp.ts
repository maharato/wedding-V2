export const attendanceOptions = [
  { value: "yes", label: "Count me in" },
  { value: "no",  label: "Count me out" },
] as const;
export type Attendance = (typeof attendanceOptions)[number]["value"];

export type RSVPPayload = { name: string; attendance: Attendance; message: string; website?: string };

export function validate(p: Partial<RSVPPayload>): Record<string, string> {
  const e: Record<string, string> = {};
  const name = (p.name ?? "").trim();
  if (name.length < 2) e.name = "Please enter your name (at least 2 characters).";
  else if (name.length > 80) e.name = "Name is too long (maximum 80 characters).";
  if (!attendanceOptions.some((o) => o.value === p.attendance)) e.attendance = "Please select one of the options.";
  if ((p.message ?? "").length > 500) e.message = "Message is too long (maximum 500 characters).";
  return e;
}
