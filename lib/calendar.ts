// "Add to Google Calendar" link for a booking request. The shop taps it after
// confirming the booking; Google Calendar opens a pre-filled new event to
// check and save. No API keys or calendar access needed.
//
// Title: colour dot per service, service first, then the contact name, e.g.
//   🔵 1pax FUNDIVE – Celia Santos (time TBC)
//   🟠🔵🟢 1pax INTRO + 2pax FUNDIVE + 1pax LINE TRAINING – Ana Cruz
// Multi-day bookings get one event per day, titled "… (day 2/3)".
// Description follows the shop's own format:
//   DP: 300 (paid) / Booking date: … / Name: … (WhatsApp template fields)
// The guest's email and the staff list (BOOKING_CALENDAR_GUESTS) are pre-added,
// so invites go out when the event is saved.

import {
  type BookingRequest,
  contactLabel,
  DOWNPAYMENT,
  type Participant,
  type Service,
  transportLabel,
} from "@/lib/booking-request";
import { gearItems, gearPerDay } from "@/lib/gear";

const TITLE_NAME: Record<Service, string> = {
  "Intro to Freediving": "INTRO",
  "Fundive with Guide": "FUNDIVE",
  "Line Training": "LINE TRAINING",
  "Molchanovs Wave 1": "WAVE 1",
  "Molchanovs Wave 2": "WAVE 2",
  "Molchanovs Wave 3": "WAVE 3",
};

// Colour per service, shown as a dot at the start of the title
// (a calendar link can't set Google's event colour).
const SERVICE_DOT: Record<Service, string> = {
  "Intro to Freediving": "🟠",
  "Fundive with Guide": "🔵",
  "Line Training": "🟢",
  "Molchanovs Wave 1": "🟣",
  "Molchanovs Wave 2": "🟣",
  "Molchanovs Wave 3": "🟣",
};

export type Slot = { start: number; end: number }; // hours, Manila time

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

// The session window for the whole group (earliest start to latest end),
// or null when only multi-day courses were booked. Shared with the client
// confirmation message so both always agree.
export function sessionSlot(b: BookingRequest): Slot | null {
  const slots = b.participants.map((p) => slotFor(p.service, b.time)).filter((s): s is Slot => s !== null);
  if (!slots.length) return null;
  return { start: Math.min(...slots.map((s) => s.start)), end: Math.max(...slots.map((s) => s.end)) };
}

// Start of the dive in minutes after midnight (courses: 8AM).
export const COURSE_START_HOUR = 8;
export function diveStartMinutes(b: BookingRequest) {
  return (sessionSlot(b)?.start ?? COURSE_START_HOUR) * 60;
}

// Pickup is 30 minutes before the dive starts.
export const PICKUP_LEAD_MINUTES = 30;
export function pickupMinutes(b: BookingRequest) {
  return diveStartMinutes(b) - PICKUP_LEAD_MINUTES;
}

// The shop's style: "8AM", "7:30AM", "12NN", "12:30PM", "1PM"
export function timeLabel(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 12 && m === 0) return "12NN";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""}${h < 12 ? "AM" : "PM"}`;
}

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (date: string) => date.replaceAll("-", "");

function nextDay(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

// "Nov 29 2026" (the shop's style)
function shortDate(d: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila", month: "short", day: "numeric", year: "numeric",
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("month")} ${get("day")} ${get("year")}`;
}

// "Saturday, Dec 5 2026"
function longDate(date: string) {
  const d = new Date(`${date}T12:00:00+08:00`);
  const weekday = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", weekday: "long" }).format(d);
  return `${weekday}, ${shortDate(d)}`;
}

function rental(p: Participant) {
  const items = gearItems(p);
  if (!items.length) return "None";
  const names = items.map(
    (i) =>
      `${i.label}${p.finSize && i.label.endsWith("fins") ? ` (${p.finSize})` : ""}${i.note === "included" ? " (included)" : ""}`,
  );
  const total = gearPerDay(p);
  return `${names.join(", ")}${total ? ` – ₱${total.toLocaleString("en-PH")}/day` : ""}`;
}

// One person: plain value. Group: "Name – value" per person, or one value if everyone shares it.
function perPerson(b: BookingRequest, value: (p: Participant) => string, separator = "; ") {
  const values = b.participants.map(value);
  if (b.participants.length === 1 || values.every((v) => v === values[0])) return values[0];
  return b.participants.map((p, i) => `${p.name} – ${values[i]}`).join(separator);
}

export function calendarEvent(b: BookingRequest, bookedAt: Date = new Date()) {
  // Title: "🔵 1pax FUNDIVE – Celia Santos", groups "🟠🔵 1pax INTRO + 2pax FUNDIVE – Ana Cruz".
  // Service first so it survives Google's truncation in month view and on phones.
  const kinds = [...new Set(b.participants.map((p) => p.service))];
  const dots = [...new Set(kinds.map((s) => SERVICE_DOT[s]))].join("");
  // "1pax INTRO + 2pax FUNDIVE + 1pax LINE TRAINING": head count per session
  const names = kinds
    .map((s) => `${b.participants.filter((p) => p.service === s).length}pax ${TITLE_NAME[s]}`)
    .join(" + ");
  const fundiveTimeUnclear =
    kinds.includes("Fundive with Guide") && !wantsAfternoon(b.time) && !wantsMorning(b.time);
  const dayTag = b.dayCount > 1 ? ` (day ${b.dayNumber}/${b.dayCount})` : "";
  const title = `${dots} ${names} – ${b.contactName}${fundiveTimeUnclear ? " (time TBC)" : ""}${dayTag}${b.ref ? ` · ${b.ref}` : ""}`;

  // Timed event spanning everyone's sessions, or all-day when only courses were booked.
  const slot = sessionSlot(b);
  const dates = slot
    ? `${ymd(b.date)}T${pad(slot.start)}0000/${ymd(b.date)}T${pad(slot.end)}0000`
    : `${ymd(b.date)}/${ymd(nextDay(b.date))}`;

  const dp = b.participants.reduce((sum, p) => sum + DOWNPAYMENT[p.service], 0);
  const notes = b.notes.length > 500 ? `${b.notes.slice(0, 500)}…` : b.notes;
  const gear = perPerson(b, rental, "\n");

  // Multi-day: this day's DP, then the whole booking's (paid once for all days).
  const dpLine =
    b.dayCount > 1
      ? `DP: ${dp} this day, ${b.bookingDownpayment} for all ${b.dayCount} days (${b.bookingDownpayment ? (b.receipt ? "paid" : "unpaid") : "none"})`
      : dp ? `DP: ${dp} (${b.receipt ? "paid" : "unpaid"})` : "DP: 0";

  const details = [
    ...(b.ref ? [`Booking ref: ${b.ref}`] : []),
    dpLine,
    `Booking date: ${shortDate(bookedAt)}`,
    "",
    `Name: ${b.contactName}`,
    `No. of Participants: ${b.participants.length}`,
    `Preferred Date & Time: ${longDate(b.date)}${b.time ? `, ${b.time}` : ""}${b.dayCount > 1 ? ` (day ${b.dayNumber} of ${b.dayCount})` : ""}`,
    `Transportation: ${transportLabel(b)}`,
    ...(b.transport && b.transport !== "none" ? [`Pickup time: ${timeLabel(pickupMinutes(b))}`] : []),
    `Selected Service(s): ${perPerson(b, (p) => p.service)}`,
    `Contact Number: ${b.phone}`,
    `Email Address: ${b.email}`,
    `Preferred Contact: ${contactLabel(b)}`,
    `Level of Freediving Experience: ${perPerson(b, (p) => p.experience)}`,
    "",
    "Gear Rental:",
    gear,
    "",
    "Additional Notes for Us:",
    notes || "-",
  ].join("\n");

  return { title, dates, details, timed: slot !== null };
}

const EMAIL = /^[^\s@,]+@[^\s@,]+\.[^\s@,]+$/;

// Staff invited to every booking event, from the BOOKING_CALENDAR_GUESTS
// environment variable (comma-separated). Kept out of the code because the
// repository is public.
export function staffGuests(env = process.env.BOOKING_CALENDAR_GUESTS ?? "") {
  return env.split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter((e) => EMAIL.test(e));
}

// Event location: the shop's Google Maps listing (Google Calendar shows it as a link).
export const CALENDAR_LOCATION = "https://maps.app.goo.gl/AyL8UoQzAsuWVVoZ7";

// "Day 2 · Tue, Dec 15" (button labels for multi-day bookings)
export function dayButtonLabel(b: BookingRequest) {
  const d = new Date(`${b.date}T12:00:00+08:00`);
  const when = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", weekday: "short", month: "short", day: "numeric" }).format(d);
  return `Day ${b.dayNumber} · ${when}`;
}

export function googleCalendarLink(b: BookingRequest, bookedAt: Date = new Date()) {
  const e = calendarEvent(b, bookedAt);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: e.dates,
    ctz: "Asia/Manila",
    location: CALENDAR_LOCATION,
    details: e.details,
    // Guest + staff pre-added; Google asks whether to send the invites on save.
    add: [...new Set([b.email.toLowerCase(), ...staffGuests()])].filter((e) => EMAIL.test(e)).join(","),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
