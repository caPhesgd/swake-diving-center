// Blocked booking dates, read from a Google Calendar.
//
// The shop keeps a separate calendar (e.g. "Swake blocking"). Every event on
// it blocks the day(s) it covers: all-day events, multi-day events, timed
// events and repeating events ("closed every Monday"). Cancelled events and
// deleted repeats are ignored.
//
// The event title says what is blocked:
//   "BLOCKED", "Typhoon", anything without a service name → everything
//   "Intro full"           → Intro to Freediving only
//   "Fundive full"         → Fundive with Guide only
//   "Line training full"   → Line Training only
//   "Courses full", "Wave" → all Molchanovs courses
//   "Intro + Line training full" → both
//
// The calendar's private iCal address goes in the BOOKING_BLOCK_CALENDAR_ICS
// environment variable (Vercel). It is never sent to the browser, and only
// dates leave the server, never event titles or descriptions.
// If the variable is missing or the feed can't be read, no dates are blocked
// and bookings work as before.
//
// Daily limits (see getAvailability below): people already booked are counted
// from a second calendar, the shared bookings calendar, and a service is
// shown as full once its limit for the day is reached.

import {
  type Availability,
  BLOCK_GROUPS,
  type BlockedDays,
  type BlockGroup,
  type SpotsLeft,
  todayInManila,
} from "@/lib/booking-request";

export const BLOCK_WINDOW_DAYS = 548; // about 18 months ahead
const REFRESH_SECONDS = 300; // re-read the calendar at most every 5 minutes
const MAX_OCCURRENCES = 2000;

// ---------- dates as day numbers (days since 1970-01-01) ----------

const DAY_MS = 86_400_000;
const toDay = (ymd: string) => Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)) / DAY_MS;
const fromDay = (day: number) => new Date(day * DAY_MS).toISOString().slice(0, 10);
const weekday = (day: number) => (day + 4) % 7; // 0 = Sunday (1970-01-01 was a Thursday)

// ---------- iCal parsing ----------

type Prop = { params: Record<string, string>; value: string };
type VEvent = Map<string, Prop[]>;

function parseEvents(ics: string): VEvent[] {
  const lines = ics.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const events: VEvent[] = [];
  let current: VEvent | null = null;
  let depth = 0; // skip nested blocks such as VALARM
  for (const line of lines) {
    if (line === "BEGIN:VEVENT") { current = new Map(); depth = 0; continue; }
    if (line === "END:VEVENT") { if (current) events.push(current); current = null; continue; }
    if (!current) continue;
    if (line.startsWith("BEGIN:")) { depth++; continue; }
    if (line.startsWith("END:")) { depth--; continue; }
    if (depth > 0) continue;
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const [name, ...rawParams] = line.slice(0, colon).split(";");
    const params: Record<string, string> = {};
    for (const p of rawParams) {
      const eq = p.indexOf("=");
      if (eq > 0) params[p.slice(0, eq).toUpperCase()] = p.slice(eq + 1).replace(/^"|"$/g, "");
    }
    const key = name.toUpperCase();
    current.set(key, [...(current.get(key) ?? []), { params, value: line.slice(colon + 1).trim() }]);
  }
  return events;
}

// Offset of a time zone from UTC (minutes) at a given instant.
function zoneOffsetMinutes(tz: string, utcMs: number) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: tz, hourCycle: "h23",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(new Date(utcMs));
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
    return (asUtc - utcMs) / 60_000;
  } catch {
    return 8 * 60; // unknown zone: assume Philippine time
  }
}

const MANILA_OFFSET_MS = 8 * 3600_000;

// A DTSTART/DTEND value → { day (in Philippine time), allDay, ms (UTC, timed only) }
function readTime(prop: Prop | undefined): { day: number; allDay: boolean; ms: number } | null {
  if (!prop) return null;
  const v = prop.value;
  const date = v.match(/^(\d{4})(\d{2})(\d{2})$/);
  if (date) {
    const day = Date.UTC(+date[1], +date[2] - 1, +date[3]) / DAY_MS;
    return { day, allDay: true, ms: day * DAY_MS };
  }
  const dt = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z?)$/);
  if (!dt) return null;
  const wall = Date.UTC(+dt[1], +dt[2] - 1, +dt[3], +dt[4], +dt[5], +dt[6]);
  let ms: number;
  if (dt[7]) ms = wall; // UTC
  else if (prop.params.TZID) ms = wall - zoneOffsetMinutes(prop.params.TZID, wall) * 60_000;
  else ms = wall - MANILA_OFFSET_MS; // "floating" time: treat as Philippine time
  return { day: Math.floor((ms + MANILA_OFFSET_MS) / DAY_MS), allDay: false, ms };
}

function readDays(props: Prop[] | undefined): number[] {
  const days: number[] = [];
  for (const p of props ?? [])
    for (const value of p.value.split(",")) {
      const t = readTime({ params: p.params, value });
      if (t) days.push(t.day);
    }
  return days;
}

const BYDAY: Record<string, number> = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };

// Start days of a repeating event (RRULE), from its first day up to `until`.
function repeatStarts(rule: string, first: number, until: number): number[] {
  const r: Record<string, string> = {};
  for (const part of rule.split(";")) {
    const [k, v] = part.split("=");
    if (k && v) r[k.toUpperCase()] = v;
  }
  const interval = Math.max(1, Number(r.INTERVAL) || 1);
  const count = r.COUNT ? Number(r.COUNT) : Infinity;
  const ruleEnd = r.UNTIL ? readTime({ params: {}, value: r.UNTIL })?.day ?? until : until;
  const last = Math.min(until, ruleEnd);
  const out: number[] = [];
  const push = (d: number) => {
    if (d >= first && d <= last && out.length < count) out.push(d);
  };

  switch (r.FREQ) {
    case "DAILY":
      for (let d = first; d <= last && out.length < Math.min(count, MAX_OCCURRENCES); d += interval) push(d);
      break;
    case "WEEKLY": {
      const days = (r.BYDAY ? r.BYDAY.split(",").map((s) => BYDAY[s.slice(-2)]).filter((n) => n !== undefined) : [weekday(first)]).sort();
      const weekStart = first - weekday(first); // Sunday of the first week
      for (let w = weekStart; w <= last && out.length < Math.min(count, MAX_OCCURRENCES); w += 7 * interval)
        for (const wd of days) push(w + wd);
      break;
    }
    case "MONTHLY":
    case "YEARLY": {
      const start = new Date(first * DAY_MS);
      const step = r.FREQ === "MONTHLY" ? interval : 12 * interval;
      for (let i = 0; out.length < Math.min(count, MAX_OCCURRENCES); i += step) {
        const d = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, start.getUTCDate()));
        const day = d.getTime() / DAY_MS;
        if (day > last) break;
        if (d.getUTCDate() === start.getUTCDate()) push(day); // skip e.g. Feb 31
      }
      break;
    }
    default:
      push(first); // unsupported repeat: block the first occurrence only
  }
  return out;
}

// Which services an event title blocks (no service named → all of them).
export function groupsFromTitle(title: string): BlockGroup[] {
  const t = title.toLowerCase().replace(/\\[,;]/g, " ");
  const found = new Set<BlockGroup>();
  if (/\bintro/.test(t)) found.add("intro");
  if (/\bfun\s*-?\s*dives?\b/.test(t)) found.add("fundive");
  if (/\bline\b/.test(t)) found.add("line");
  if (/\b(waves?|courses?|certification)\b/.test(t)) found.add("courses");
  return found.size ? [...found] : [...BLOCK_GROUPS];
}

// Every event's title and the days it covers (Philippine time), from `from`
// to `until` (day numbers). Handles all-day, multi-day, timed and repeating
// events; skips cancelled events and deleted or moved repeats.
function eventDays(ics: string, from: number, until: number): { title: string; days: number[] }[] {
  const events = parseEvents(ics);

  // Repeats that were moved or cancelled one at a time (RECURRENCE-ID):
  // the original day of that repeat no longer counts.
  const overridden = new Map<string, Set<number>>();
  for (const e of events) {
    const uid = e.get("UID")?.[0]?.value;
    const rid = readTime(e.get("RECURRENCE-ID")?.[0]);
    if (uid && rid) overridden.set(uid, (overridden.get(uid) ?? new Set()).add(rid.day));
  }

  const out: { title: string; days: number[] }[] = [];
  for (const e of events) {
    if (e.get("STATUS")?.[0]?.value.toUpperCase() === "CANCELLED") continue;
    const start = readTime(e.get("DTSTART")?.[0]);
    if (!start) continue;
    const end = readTime(e.get("DTEND")?.[0]);

    // How many days one occurrence covers.
    let span = 1;
    if (end && start.allDay) span = Math.max(1, end.day - start.day); // DTEND is the day after
    else if (end && !start.allDay) span = Math.max(1, Math.floor((end.ms - 1 + MANILA_OFFSET_MS) / DAY_MS) - start.day + 1);

    const rrule = e.get("RRULE")?.[0]?.value;
    const isOverride = e.has("RECURRENCE-ID");
    const uid = e.get("UID")?.[0]?.value ?? "";
    const skip = new Set([...readDays(e.get("EXDATE")), ...(isOverride ? [] : overridden.get(uid) ?? [])]);
    const starts = rrule && !isOverride ? repeatStarts(rrule, start.day, until) : [start.day];

    const days: number[] = [];
    for (const s of starts) {
      if (skip.has(s)) continue;
      for (let d = s; d < s + span; d++) if (d >= from && d <= until) days.push(d);
    }
    if (days.length) out.push({ title: e.get("SUMMARY")?.[0]?.value ?? "", days });
  }
  return out;
}

// "Fundive limit 15", "Intro max 3", "Limit 4" → a different daily limit for
// that day (no service named → every service). These events don't block.
const LIMIT_RE = /\b(?:limit|max)\s*:?\s*(\d+)\b/i;

// Blocked days from today to about 18 months ahead, with the services
// blocked on each (date → groups; all four groups = closed that day).
export function blockedDaysFromIcs(ics: string, today: string): BlockedDays {
  const from = toDay(today);
  const blocked = new Map<number, Set<BlockGroup>>();
  for (const { title, days } of eventDays(ics, from, from + BLOCK_WINDOW_DAYS)) {
    if (LIMIT_RE.test(title)) continue;
    const groups = groupsFromTitle(title);
    for (const d of days) {
      const day = blocked.get(d) ?? new Set<BlockGroup>();
      for (const g of groups) day.add(g);
      blocked.set(d, day);
    }
  }
  const out: BlockedDays = {};
  for (const d of [...blocked.keys()].sort((a, b) => a - b))
    out[fromDay(d)] = BLOCK_GROUPS.filter((g) => blocked.get(d)!.has(g)); // fixed order
  return out;
}

type PerDay = Record<string, Partial<Record<BlockGroup, number>>>;

// Custom limits for single days, from "… limit N" events on the blocking calendar.
export function limitsFromIcs(ics: string, today: string): PerDay {
  const from = toDay(today);
  const out: PerDay = {};
  for (const { title, days } of eventDays(ics, from, from + BLOCK_WINDOW_DAYS)) {
    const m = title.match(LIMIT_RE);
    if (!m) continue;
    for (const d of days) {
      const date = fromDay(d);
      for (const g of groupsFromTitle(title.replace(LIMIT_RE, ""))) out[date] = { ...out[date], [g]: Number(m[1]) };
    }
  }
  return out;
}

// The one service a booking-title name stands for ("FUNDIVE", "WAVE 2", …).
function groupOfName(name: string): BlockGroup | null {
  const found = groupsFromTitle(name);
  return found.length === 1 ? found[0] : null;
}

// People booked per day and service, from the bookings calendar. Counts
// "Npax SERVICE" in event titles, as the booking emails' calendar links
// write them: "🟠🔵 1pax INTRO + 2pax FUNDIVE – Ana Cruz".
export function bookedFromIcs(ics: string, today: string): PerDay {
  const from = toDay(today);
  const out: PerDay = {};
  for (const { title, days } of eventDays(ics, from, from + BLOCK_WINDOW_DAYS)) {
    for (const m of title.replace(/\\[,;]/g, " ").matchAll(/(\d+)\s*pax\s+([a-z][a-z0-9 ]*?)\s*(?=\+|–|—|-|\(|$)/gi)) {
      const g = groupOfName(m[2]);
      if (!g) continue;
      for (const d of [...new Set(days)]) {
        const date = fromDay(d);
        out[date] = { ...out[date], [g]: (out[date]?.[g] ?? 0) + Number(m[1]) };
      }
    }
  }
  return out;
}

// Default people per day for each service. Change them without code in the
// BOOKING_DAILY_LIMITS environment variable (Vercel), e.g.
// "intro=6, fundive=10, line=6, courses=4"; single days with a "… limit N"
// event on the blocking calendar.
export const DEFAULT_DAILY_LIMITS: Record<BlockGroup, number> = { intro: 6, fundive: 10, line: 6, courses: 4 };

export function dailyLimits(setting = process.env.BOOKING_DAILY_LIMITS): Record<BlockGroup, number> {
  const limits = { ...DEFAULT_DAILY_LIMITS };
  for (const part of (setting ?? "").split(/[,;\n]/)) {
    const m = part.match(/^\s*([a-z ]+?)\s*[=:]\s*(\d+)\s*$/i);
    const g = m ? groupOfName(m[1]) : null;
    if (m && g) limits[g] = Number(m[2]);
  }
  return limits;
}

// Spots left per day and service (only days with bookings or a custom
// limit), plus the blocked days with services that are full added.
export function availabilityFrom(
  blocked: BlockedDays,
  booked: PerDay,
  dayLimits: PerDay,
  limits: Record<BlockGroup, number>,
): Availability {
  const spotsLeft: SpotsLeft = {};
  const merged: Record<string, BlockGroup[]> = Object.fromEntries(Object.entries(blocked).map(([d, g]) => [d, [...g]]));
  for (const date of new Set([...Object.keys(booked), ...Object.keys(dayLimits)])) {
    for (const g of BLOCK_GROUPS) {
      if (booked[date]?.[g] === undefined && dayLimits[date]?.[g] === undefined) continue;
      const left = Math.max(0, (dayLimits[date]?.[g] ?? limits[g]) - (booked[date]?.[g] ?? 0));
      spotsLeft[date] = { ...spotsLeft[date], [g]: left };
      if (left === 0 && !merged[date]?.includes(g)) merged[date] = [...(merged[date] ?? []), g];
    }
  }
  for (const d of Object.keys(merged)) merged[d] = BLOCK_GROUPS.filter((g) => merged[d].includes(g));
  return { blocked: merged, spotsLeft, limits };
}

async function readIcs(url: string | undefined, what: string): Promise<string | null> {
  if (!url?.trim()) return null;
  try {
    const res = await fetch(url.trim(), { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } catch (e) {
    // Don't log the URL: it is a private address.
    console.error(`Availability: couldn't read the ${what} calendar:`, e instanceof Error ? e.message : e);
    return null;
  }
}

// Blocked days and spots left, for the booking form and the server check.
// The bookings calendar's private iCal address goes in
// BOOKING_SCHEDULE_CALENDAR_ICS (Vercel). Without it, nothing is counted and
// only the blocking calendar applies.
export async function getAvailability(): Promise<Availability> {
  const today = todayInManila();
  const [blocking, bookings] = await Promise.all([
    readIcs(process.env.BOOKING_BLOCK_CALENDAR_ICS, "blocking"),
    readIcs(process.env.BOOKING_SCHEDULE_CALENDAR_ICS, "bookings"),
  ]);
  return availabilityFrom(
    blocking ? blockedDaysFromIcs(blocking, today) : {},
    bookings ? bookedFromIcs(bookings, today) : {},
    blocking ? limitsFromIcs(blocking, today) : {},
    dailyLimits(),
  );
}
