// Shared by the /book form (client) and the submit action (server).

import type { BookingTopic } from "@/lib/booking";
import { FIN_TYPES, type FinType, gearItems, gearPerDay, MASK_TYPES, type MaskType } from "@/lib/gear";
import { DOWNPAYMENT_PERCENT, formatPeso } from "@/lib/payment";

export const SERVICE_OPTIONS = [
  "Intro to Freediving",
  "Fundive with Guide",
  "Line Training",
  "Molchanovs Wave 1",
  "Molchanovs Wave 2",
  "Molchanovs Wave 3",
] as const;
export type Service = (typeof SERVICE_OPTIONS)[number];

export const EXPERIENCE_OPTIONS = ["1st time", "Beginner", "Certified"] as const;
export type Experience = (typeof EXPERIENCE_OPTIONS)[number];

// First-timers can only start with an intro session or a Wave 1 course.
export const FIRST_TIMER_SERVICES: readonly Service[] = [
  "Intro to Freediving",
  "Molchanovs Wave 1",
];

// startedEarlier: the person has an Intro or Wave 1 on an earlier date of the
// same booking, so a first-timer can go on to fundives or line training.
export function servicesFor(experience: string, startedEarlier = false): readonly Service[] {
  return experience === "1st time" && !startedEarlier ? FIRST_TIMER_SERVICES : SERVICE_OPTIONS;
}

// Groups the shop can block separately in its "Swake blocking" calendar.
export const BLOCK_GROUPS = ["intro", "fundive", "line", "courses"] as const;
export type BlockGroup = (typeof BLOCK_GROUPS)[number];
export const BLOCK_GROUP_LABEL: Record<BlockGroup, string> = {
  intro: "Intro to Freediving",
  fundive: "Fundive with Guide",
  line: "Line Training",
  courses: "Molchanovs courses",
};
export function blockGroupFor(service: string): BlockGroup | null {
  if (service === "Intro to Freediving") return "intro";
  if (service === "Fundive with Guide") return "fundive";
  if (service === "Line Training") return "line";
  if (service.startsWith("Molchanovs")) return "courses";
  return null;
}
// Blocked days: date (YYYY-MM-DD) → the groups blocked that day.
// All four groups = the whole day is closed.
export type BlockedDays = Record<string, readonly BlockGroup[]>;
export const isFullyBlocked = (groups: readonly BlockGroup[] | undefined) =>
  !!groups && BLOCK_GROUPS.every((g) => groups.includes(g));

// Spots left per day and service, for days with bookings or a custom limit
// (date → group → people who can still book). Full services also appear in
// the blocked days.
export type SpotsLeft = Record<string, Partial<Record<BlockGroup, number>>>;
// limits: the usual people per day for each service (days not in spotsLeft).
export type DailyLimits = Partial<Record<BlockGroup, number>>;
export type Availability = { blocked: BlockedDays; spotsLeft: SpotsLeft; limits: DailyLimits };

// " (2 left)" for a service that's nearly full that day, else "".
export function spotsLeftLabel(service: string, date: string, spots: SpotsLeft): string {
  const group = blockGroupFor(service);
  const left = group ? spots[date]?.[group] : undefined;
  return left !== undefined && left > 0 && left <= 3 ? ` (${left} left)` : "";
}

// The reason a participant's service can't be booked on a date, if any.
export function serviceBlockedMessage(service: string, date: string, blocked: BlockedDays): string | null {
  const group = blockGroupFor(service);
  if (!group || !blocked[date]?.includes(group)) return null;
  const when = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" })
    .format(new Date(`${date}T00:00:00Z`));
  const name = group === "courses" ? "Molchanovs courses aren’t" : `${BLOCK_GROUP_LABEL[group]} isn’t`;
  return `${name} available on ${when}. Please choose another date or service.`;
}

// 20% downpayment per participant, in pesos. Certification courses: none.
export const DOWNPAYMENT: Record<Service, number> = {
  "Intro to Freediving": 500,
  "Fundive with Guide": 300,
  "Line Training": 300,
  "Molchanovs Wave 1": 0,
  "Molchanovs Wave 2": 0,
  "Molchanovs Wave 3": 0,
};

export const CONTACT_METHODS = ["WhatsApp", "Messenger", "Instagram"] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

// "@swake.divers", "instagram.com/swake.divers/", "https://www.instagram.com/swake.divers?igsh=…" → "swake.divers"
export function instagramUsername(input: string): string {
  const s = input.trim().replace(/^@/, "");
  const fromUrl = s.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  return (fromUrl ? fromUrl[1] : s).replace(/\/.*$/, "");
}

// Site-to-site transport with pickup at the guest's location/accommodation.
// Prices are approximate: they depend on where the pickup is.
export const TRANSPORT_OPTIONS = {
  none: { label: "No, we'll meet you at the site", short: "None (meeting at the site)", price: 0 },
  motorbike: { label: "🛵 Motorbike, solo freediver", short: "Motorbike pickup (solo)", price: 700 },
  cab: { label: "🚌 Easyride cab, group", short: "Easyride cab pickup (group)", price: 2500 },
} as const;
export type Transport = keyof typeof TRANSPORT_OPTIONS;
export const TRANSPORT_KEYS = Object.keys(TRANSPORT_OPTIONS) as Transport[];

export const MAX_PARTICIPANTS = 20;
export const MAX_DAYS = 14;
// Service value for "not joining this day" (groups where not everyone dives every day).
export const NOT_JOINING = "none";
export const MAX_RECEIPT_BYTES = 4 * 1024 * 1024; // must fit Vercel's 4.5 MB request limit

// Service pre-selected for the first participant, e.g. /book?service=intro
const topicService: Partial<Record<BookingTopic, Service>> = {
  intro: "Intro to Freediving",
  fundive: "Fundive with Guide",
  lineTraining: "Line Training",
};
const PARAM_TOPIC: Record<string, BookingTopic> = {
  intro: "intro",
  fundive: "fundive",
  "line-training": "lineTraining",
  courses: "courses",
};

export function serviceForParam(param: string | undefined): Service | "" {
  if (!param) return "";
  const wave = param.match(/^wave-([123])$/);
  if (wave) return `Molchanovs Wave ${wave[1]}` as Service;
  return topicService[PARAM_TOPIC[param]] ?? "";
}

// A person in the group. Gear is chosen once and used on every day they dive.
export type Person = {
  name: string;
  experience: Experience;
  fins: FinType | ""; // "" = no fins rented
  finSize: string;
  mask: MaskType | ""; // "" = no mask rented
  weightBelt: boolean;
};
// A person on one day, with that day's service.
export type Participant = Person & { service: Service };

// One day of a booking. services[i] is person i's service that day,
// or NOT_JOINING.
export type Day = { date: string; time: string; services: (Service | typeof NOT_JOINING)[] };

export type Receipt = { filename: string; type: string; data: Uint8Array };

// What the guest sends: the group, and one or more days, each with its own
// date, time and service per person.
export type Booking = {
  contactName: string;
  phone: string;
  email: string;
  contactMethod?: ContactMethod; // how the guest wants to be contacted (default WhatsApp)
  contactHandle?: string; // Messenger name/profile link or Instagram username
  transport?: Transport; // default "none"
  pickupLocation?: string; // required when transport isn't "none"
  people: Person[];
  days: Day[];
  notes: string;
  receipt?: Receipt;
  ref?: string; // booking reference, e.g. SWK-1220-K7Q (set when the request is sent)
};

// One day of a booking, with only the people diving that day
// (used for that day's calendar event).
export type BookingRequest = Omit<Booking, "people" | "days"> & {
  date: string; // YYYY-MM-DD
  time: string;
  participants: Participant[];
  dayNumber: number; // 1-based, in date order
  dayCount: number;
  bookingDownpayment: number; // for the whole booking, all days
};

// Error keys: contact fields, "participants", "consent", "receipt",
// per-person fields as "p0_name", "p1_experience", and per-day fields as
// "d0_date", "d1_p0_service" (day 2, person 1's service).
export type FieldErrors = Record<string, string>;

const str = (v: FormDataEntryValue | null, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Today's date in the Philippines (UTC+8), as YYYY-MM-DD.
export function todayInManila(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600_000).toISOString().slice(0, 10);
}

// No same-day bookings, and bookings for tomorrow close at 11 PM tonight
// (Philippine time), so the team has time to prepare.
export const BOOKING_CUTOFF_HOUR = 23;
export function firstBookableDate(now = new Date()) {
  const tomorrow = nextDay(todayInManila(now));
  const manilaHour = new Date(now.getTime() + 8 * 3600_000).getUTCHours();
  return manilaHour >= BOOKING_CUTOFF_HOUR ? nextDay(tomorrow) : tomorrow;
}

export function downpaymentFor(participants: { service: string }[]) {
  return participants.reduce((sum, p) => sum + (DOWNPAYMENT[p.service as Service] ?? 0), 0);
}

// Days in date order (days without a date last, in the order added).
export function dayOrder(days: { date: string }[]): number[] {
  return days
    .map((_, j) => j)
    .sort((a, b) => (days[a].date || "9999").localeCompare(days[b].date || "9999") || a - b);
}

// Whether person i has an Intro or Wave 1 on a day before day j.
export function startedBefore(days: { date: string; services: readonly string[] }[], j: number, i: number) {
  const order = dayOrder(days);
  return order
    .slice(0, order.indexOf(j))
    .some((k) => FIRST_TIMER_SERVICES.includes(days[k].services[i] as Service));
}

// The service a person starts with on a date: their main service, except
// that someone doing the Intro on an earlier date goes on to a Fundive.
export function defaultServiceOn(main: string, introEarlier: boolean): string {
  return main === "Intro to Freediving" && introEarlier ? "Fundive with Guide" : main;
}

// The whole booking, one entry per day in date order, with the people diving that day.
export function bookingDays(b: Booking): BookingRequest[] {
  const { people, days, ...rest } = b;
  const total = bookingDownpayment(b);
  return dayOrder(days).map((j, n) => ({
    ...rest,
    date: days[j].date,
    time: days[j].time,
    participants: people.flatMap((p, i) =>
      days[j].services[i] && days[j].services[i] !== NOT_JOINING ? [{ ...p, service: days[j].services[i] as Service }] : []),
    dayNumber: n + 1,
    dayCount: days.length,
    bookingDownpayment: total,
  }));
}

// 20% of every session: each person, each day.
export function bookingDownpayment(b: Pick<Booking, "days">) {
  return b.days.reduce((sum, d) => sum + downpaymentFor(d.services.map((service) => ({ service }))), 0);
}

// Identify the receipt by its contents, not its name or claimed type.
export function sniffReceiptType(bytes: Uint8Array): string | null {
  const b = bytes;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  const ascii = (from: number, to: number) => String.fromCharCode(...b.subarray(from, to));
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
  if (ascii(0, 5) === "%PDF-") return "application/pdf";
  if (ascii(4, 8) === "ftyp" && /^(heic|heix|mif1|msf1|hevc)$/.test(ascii(8, 12))) return "image/heic";
  return null;
}

const EXTENSION: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "application/pdf": "pdf",
  "image/heic": "heic",
};

// The day after a date, YYYY-MM-DD.
export function nextDay(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

// "Tue, Dec 15"
export function shortDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" })
    .format(new Date(`${date}T00:00:00Z`));
}

// The form: participants with their main service, then one or more dates,
// each listing everyone's service that date (starting from the main one).
// blocked: days (and services) the shop has blocked in its calendar.
export async function parseBooking(
  form: FormData,
  blocked: BlockedDays = {},
  spots: SpotsLeft = {},
  limits: DailyLimits = {},
): Promise<{
  data: Booking;
  errors: FieldErrors;
}> {
  const errors: FieldErrors = {};

  const count = Math.min(Number(str(form.get("participantCount"), 3)) || 0, MAX_PARTICIPANTS);
  const people: Person[] = [];
  const services: Service[] = [];
  for (let i = 0; i < count; i++) {
    const f = (k: string, max?: number) => str(form.get(`p${i}_${k}`), max);
    const p: Person = {
      name: f("name", 100),
      experience: f("experience", 20) as Experience,
      fins: (FIN_TYPES as string[]).includes(f("fins")) ? (f("fins") as FinType) : "",
      finSize: f("finSize", 40),
      mask: (MASK_TYPES as string[]).includes(f("mask")) ? (f("mask") as MaskType) : "",
      weightBelt: f("weightBelt") === "yes",
    };
    const service = f("service", 60) as Service;
    if (!p.name) errors[`p${i}_name`] = "Please enter this participant’s name.";
    if (!(EXPERIENCE_OPTIONS as readonly string[]).includes(p.experience))
      errors[`p${i}_experience`] = "Please choose an experience level.";
    if (!(SERVICE_OPTIONS as readonly string[]).includes(service))
      errors[`p${i}_service`] = "Please choose a service.";
    people.push(p);
    services.push(service);
  }
  if (count < 1) errors.participants = "Please add at least one participant.";

  // Dates: "2026-12-14" or "2026-12-14,2026-12-15,…"; services per date as
  // d0_p1_service (first date, second person).
  const dates = [...new Set(str(form.get("date"), 11 * MAX_DAYS).split(",").map((d) => d.trim()).filter(Boolean))]
    .slice(0, MAX_DAYS)
    .sort();
  const time = str(form.get("time"), 60);
  const earliest = firstBookableDate();
  if (!dates.length || dates.some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) errors.date = "Please choose a date.";
  else if (dates[0] < earliest)
    errors.date =
      "Online bookings close at 11 PM the day before, and we don’t take same-day bookings online. Please choose a later date, or message us on WhatsApp.";
  else if (dates.some((d) => isFullyBlocked(blocked[d]))) {
    const shut = dates.filter((d) => isFullyBlocked(blocked[d])).map(shortDate).join(", ");
    errors.date = `Sorry, we’re fully booked or closed on ${shut}. Please choose another date, or message us on WhatsApp.`;
  }

  const days: Day[] = dates.map((date, j) => ({
    date,
    time,
    services: services.map((main, i) => (str(form.get(`d${j}_p${i}_service`), 60) || main) as Day["services"][number]),
  }));
  days.forEach((d, j) => {
    d.services.forEach((s, i) => {
      const key = dates.length === 1 ? `p${i}_service` : `d${j}_p${i}_service`;
      if (errors[key]) return;
      if (s === NOT_JOINING) {
        if (people.length === 1) errors[key] = "Please choose a service.";
        return;
      }
      if (!(SERVICE_OPTIONS as readonly string[]).includes(s)) errors[key] = "Please choose a service.";
      else if (people[i].experience === "1st time" && !servicesFor("1st time", startedBefore(days, j, i)).includes(s))
        errors[key] = "First-timers start with Intro to Freediving or Molchanovs Wave 1 (on this date or an earlier one).";
      else if (!errors.date) {
        const reason = serviceBlockedMessage(s, d.date, blocked);
        if (reason) errors[key] = reason;
      }
    });
    if (people.length > 1 && d.services.every((s) => s === NOT_JOINING))
      errors[`d${j}_p0_service`] = "Please choose a service for at least one person on this date.";

    // Daily limits: more people on a service than spots left that day.
    for (const g of BLOCK_GROUPS) {
      const left = spots[d.date]?.[g] ?? limits[g];
      if (left === undefined || left <= 0) continue; // none left: already shown as full
      const joining = d.services.flatMap((s, i) => (s !== NOT_JOINING && blockGroupFor(s) === g ? [i] : []));
      if (joining.length <= left) continue;
      const i = joining[joining.length - 1];
      const key = dates.length === 1 ? `p${i}_service` : `d${j}_p${i}_service`;
      const name = g === "courses" ? "Molchanovs courses" : BLOCK_GROUP_LABEL[g];
      errors[key] ??= `Only ${left} spot${left === 1 ? "" : "s"} left for ${name} on ${shortDate(d.date)}. Please choose another date or fewer people, or message us on WhatsApp.`;
    }
  });

  const data: Booking = {
    contactName: str(form.get("contactName"), 100),
    phone: str(form.get("phone"), 40),
    email: str(form.get("email"), 120),
    contactMethod: ((CONTACT_METHODS as readonly string[]).includes(str(form.get("contactMethod"), 20))
      ? str(form.get("contactMethod"), 20)
      : "WhatsApp") as ContactMethod,
    contactHandle: str(form.get("contactHandle"), 150),
    transport: ((TRANSPORT_KEYS as string[]).includes(str(form.get("transport"), 20))
      ? str(form.get("transport"), 20)
      : "none") as Transport,
    pickupLocation: str(form.get("pickupLocation"), 200),
    people,
    days,
    notes: str(form.get("notes"), 2000),
  };

  if (!data.contactName) errors.contactName = "Please enter your name.";
  if (data.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a contact number (WhatsApp if you have it).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (data.contactMethod === "Instagram") {
    data.contactHandle = instagramUsername(data.contactHandle ?? "");
    if (!/^[A-Za-z0-9._]{1,30}$/.test(data.contactHandle))
      errors.contactHandle = "Please enter your Instagram username, e.g. @yourname.";
  } else if (data.contactMethod === "Messenger") {
    if (!data.contactHandle) errors.contactHandle = "Please enter your Facebook name or profile link.";
  } else {
    data.contactHandle = "";
  }
  if (data.transport === "none") {
    data.pickupLocation = "";
  } else {
    if (!data.pickupLocation) errors.pickupLocation = "Please tell us where to pick you up (your accommodation or location).";
    if (data.transport === "motorbike" && people.length > 1)
      errors.transport = "The motorbike is for solo freedivers. For groups, please choose the cab.";
  }
  if (form.get("consent") !== "yes")
    errors.consent = "Please agree to the terms, conditions and policy to continue.";

  const file = form.get("receipt");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > MAX_RECEIPT_BYTES) {
      errors.receipt = "That file is too large. Please attach a file under 4 MB.";
    } else {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const type = sniffReceiptType(bytes);
      if (!type) {
        errors.receipt = "Please attach a photo, screenshot, or PDF of your receipt.";
      } else {
        const base = (file.name || "receipt").replace(/\.[^.]*$/, "").replace(/[^\w.-]+/g, "_").slice(0, 60) || "receipt";
        data.receipt = { filename: `${base}.${EXTENSION[type]}`, type, data: bytes };
      }
    }
  }

  return { data, errors };
}

// "Rent: Mask & snorkel, Plastic fins (size EU 42) ≈ ₱500/day"
export function rentalText(p: Person & { service?: string }) {
  const items = gearItems(p);
  if (items.length === 0) return "no rental";
  const names = items.map(
    (i) =>
      `${i.label}${p.finSize && i.label.endsWith("fins") ? ` (size ${p.finSize})` : ""}${i.note === "included" ? " (included)" : ""}`,
  );
  const total = gearPerDay(p);
  return `Rent: ${names.join(", ")}${total ? ` ≈ ${formatPeso(total)}/day` : ""}`;
}

// "WhatsApp", "Instagram – @swake.divers", "Messenger – Juan Dela Cruz"
// "Motorbike pickup (solo), around ₱700 – pickup at Coco Grove Resort"
export function transportLabel(b: Pick<BookingRequest, "transport" | "pickupLocation">) {
  const option = TRANSPORT_OPTIONS[b.transport ?? "none"];
  if (!option.price) return option.short;
  return `${option.short}, around ₱${option.price.toLocaleString("en-PH")} – pickup at ${b.pickupLocation}`;
}

export function contactLabel(b: Pick<BookingRequest, "contactMethod" | "contactHandle">) {
  const method = b.contactMethod ?? "WhatsApp";
  if (method === "WhatsApp" || !b.contactHandle) return method;
  return `${method} – ${method === "Instagram" ? "@" : ""}${b.contactHandle}`;
}

// "Mon, Dec 14 2026"
function dayLabel(date: string) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric", year: "numeric" })
    .formatToParts(new Date(`${date}T00:00:00Z`));
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("weekday")}, ${get("month")} ${get("day")} ${get("year")}`;
}

export function formatBooking(b: Booking): string {
  const total = bookingDownpayment(b);
  const days = bookingDays(b);
  const dp = (s: Service) => (DOWNPAYMENT[s] ? `DP ${formatPeso(DOWNPAYMENT[s])}` : "no DP");
  const head = [
    ...(b.ref ? [`Booking ref: ${b.ref}`] : []),
    `Contact: ${b.contactName}`,
    `Contact Number: ${b.phone}`,
    `Email Address: ${b.email}`,
    `Preferred Contact: ${contactLabel(b)}`,
  ];
  const body =
    days.length === 1
      ? [
          // One day: the familiar layout.
          `Preferred Date & Time: ${days[0].date}${days[0].time ? `, ${days[0].time}` : ""}`,
          `Transportation: ${transportLabel(b)}`,
          "",
          `Participants (${days[0].participants.length}):`,
          ...days[0].participants.map(
            (p, i) => `${i + 1}. ${p.name} – ${p.experience} – ${p.service} – ${rentalText(p)} – ${dp(p.service)}`,
          ),
        ]
      : [
          `Transportation: ${transportLabel(b)}${b.transport && b.transport !== "none" ? " (each day)" : ""}`,
          "",
          `Participants (${b.people.length}):`,
          ...b.people.map((p, i) => `${i + 1}. ${p.name} – ${p.experience} – ${rentalText(p)}`),
          "",
          `Schedule (${days.length} days):`,
          ...days.flatMap((d) => [
            `Day ${d.dayNumber} – ${dayLabel(d.date)}${d.time ? `, ${d.time}` : ""}`,
            ...d.participants.map((p) => `   • ${p.name} – ${p.service} – ${dp(p.service)}`),
          ]),
        ];
  return [
    ...head,
    ...body,
    "",
    `Downpayment (${DOWNPAYMENT_PERCENT}%): ${total ? formatPeso(total) : "none required"}`,
    total ? `Receipt: ${b.receipt ? `attached (${b.receipt.filename})` : "not sent yet"}` : "",
    "",
    `Additional Notes: ${b.notes || "-"}`,
  ]
    .filter((line, i, all) => !(line === "" && all[i - 1] === ""))
    .join("\n");
}

// Booking reference: "SWK-" + first dive date (MMDD) + 3 random characters,
// e.g. SWK-1220-K7Q. Easy to read out; no 0/O, 1/I/L to mix up. There's no
// database, so it isn't guaranteed unique, but two bookings for the same
// date sharing one is about 1 in 30,000.
const REF_CHARS = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export function bookingRef(b: Pick<Booking, "days">): string {
  const first = b.days.map((d) => d.date).filter(Boolean).sort()[0] ?? "";
  const random = crypto.getRandomValues(new Uint32Array(3));
  const code = Array.from(random, (n) => REF_CHARS[n % REF_CHARS.length]).join("");
  return `SWK-${first.slice(5, 7)}${first.slice(8, 10)}-${code}`;
}

export function bookingSubject(b: Booking) {
  const total = bookingDownpayment(b);
  const days = bookingDays(b);
  const pax = b.people.length;
  const dp = total
    ? ` · DP ${formatPeso(total)}${b.receipt ? " · receipt attached" : " · no receipt yet"}`
    : "";
  const when = days.length === 1 ? `on ${days[0].date}` : `· ${days.length} days from ${days[0].date}`;
  return `New booking${b.ref ? ` ${b.ref}` : ""}: ${pax} pax ${when}${dp}`;
}
