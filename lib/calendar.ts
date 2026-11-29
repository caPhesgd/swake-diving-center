// "Add to Google Calendar" link for a booking request. The shop taps it after
// confirming the booking; Google Calendar opens a pre-filled new event to
// check and save. No API keys or calendar access needed.

import { type BookingRequest, downpaymentFor, type Service } from "@/lib/booking-request";
import { formatPeso } from "@/lib/payment";
import { site } from "@/lib/site-data";

const SHORT_NAME: Record<Service, string> = {
  "Intro to Freediving": "Intro",
  "Fundive with Guide": "Fundive",
  "Line Training": "Line Training",
  "Molchanovs Wave 1": "Wave 1",
  "Molchanovs Wave 2": "Wave 2",
  "Molchanovs Wave 3": "Wave 3",
};

type Slot = { start: number; end: number }; // hours, Manila time

const MORNING: Slot = { start: 8, end: 12 };
const AFTERNOON: Slot = { start: 13, end: 17 };

// "1pm", "1 PM", "p.m.", "afternoon", "hapon" / "8am", "morning", "umaga"
function wantsAfternoon(time: string) {
  return /(\d\s*p\.?m\b|\bp\.?m\b|afternoon|hapon)/i.test(time);
}
function wantsMorning(time: string) {
  return /(\d\s*a\.?m\b|\ba\.?m\b|morning|umaga)/i.test(time);
}

// Session times from the service pages. Courses run over several days → no slot (all-day).
function slotFor(service: Service, time: string): Slot | null {
  switch (service) {
    case "Intro to Freediving":
      return MORNING; // 8AM–12NN
    case "Line Training":
      return { start: 9, end: 12 }; // 9AM–12NN
    case "Fundive with Guide":
      return wantsAfternoon(time) ? AFTERNOON : MORNING; // 8–12 or 1–5
    default:
      return null;
  }
}

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (date: string) => date.replaceAll("-", "");

function nextDay(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function calendarEvent(b: BookingRequest) {
  // Title: "Intro ×1, Fundive ×1 – Ana Cruz (2 pax)"
  const counts = new Map<string, number>();
  for (const p of b.participants) counts.set(SHORT_NAME[p.service], (counts.get(SHORT_NAME[p.service]) ?? 0) + 1);
  const what = [...counts].map(([name, n]) => `${name} ×${n}`).join(", ");

  const slots = b.participants.map((p) => slotFor(p.service, b.time)).filter((s): s is Slot => s !== null);
  const hasFundive = b.participants.some((p) => p.service === "Fundive with Guide");
  const timeUnclear = hasFundive && !wantsAfternoon(b.time) && !wantsMorning(b.time);

  const title = `${what} – ${b.contactName} (${b.participants.length} pax)${timeUnclear ? " · time TBC" : ""}`;

  // Timed event spanning everyone's sessions, or all-day when only courses were booked.
  const dates = slots.length
    ? `${ymd(b.date)}T${pad(Math.min(...slots.map((s) => s.start)))}0000/${ymd(b.date)}T${pad(Math.max(...slots.map((s) => s.end)))}0000`
    : `${ymd(b.date)}/${ymd(nextDay(b.date))}`;

  const total = downpaymentFor(b.participants);
  const notes = b.notes.length > 300 ? `${b.notes.slice(0, 300)}…` : b.notes;
  const details = [
    `Contact: ${b.contactName} · ${b.phone} · ${b.email}`,
    b.time ? `Preferred time: ${b.time}` : "",
    "",
    ...b.participants.map((p, i) => {
      const rent = [p.plasticFins && "plastic fins", p.bladeFins && "fiberglass/carbon fins", p.maskSnorkel && "mask & snorkel"]
        .filter(Boolean)
        .join(", ");
      return `${i + 1}. ${p.name} – ${p.service} – ${p.experience}${rent ? ` – rent: ${rent}${p.finSize ? ` (${p.finSize})` : ""}` : ""}`;
    }),
    "",
    total ? `Downpayment: ${formatPeso(total)} – ${b.receipt ? "receipt received" : "not received yet"}` : "No downpayment (courses)",
    notes ? `Notes: ${notes}` : "",
    "",
    "Booked via swakefreedivers.com/book",
  ]
    .filter((line, i, all) => !(line === "" && all[i - 1] === ""))
    .join("\n");

  return { title, dates, details, timed: slots.length > 0 };
}

export function googleCalendarLink(b: BookingRequest) {
  const e = calendarEvent(b);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: e.dates,
    ctz: "Asia/Manila",
    location: site.location.area,
    details: e.details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
