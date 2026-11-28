// Shared by the /book form (client) and the submit action (server).

import type { BookingTopic } from "@/lib/booking";

export const SERVICE_OPTIONS = [
  "Intro to Freediving",
  "Fundive with Guide",
  "Line Training",
  "Molchanovs Wave 1",
  "Molchanovs Wave 2",
  "Molchanovs Wave 3",
] as const;

export const EXPERIENCE_OPTIONS = ["1st time", "Beginner", "Certified"] as const;

export const MAX_PARTICIPANTS = 20;

// Services pre-ticked when arriving from a page, e.g. /book?service=intro
export const servicesForTopic: Record<BookingTopic, string[]> = {
  general: [],
  intro: ["Intro to Freediving"],
  fundive: ["Fundive with Guide"],
  lineTraining: ["Line Training"],
  courses: [],
};

export const SERVICE_PARAM: Record<string, BookingTopic> = {
  intro: "intro",
  fundive: "fundive",
  "line-training": "lineTraining",
  courses: "courses",
  "wave-1": "courses",
  "wave-2": "courses",
  "wave-3": "courses",
};

export function servicesForParam(param: string | undefined): string[] {
  if (!param) return [];
  const wave = param.match(/^wave-([123])$/);
  if (wave) return [`Molchanovs Wave ${wave[1]}`];
  const topic = SERVICE_PARAM[param];
  return topic ? servicesForTopic[topic] : [];
}

export type BookingRequest = {
  name: string;
  participants: number;
  date: string; // YYYY-MM-DD
  time: string;
  services: string[];
  phone: string;
  email: string;
  experience: string;
  plasticFins: boolean;
  bladeFins: boolean;
  finSizes: string;
  maskSnorkel: boolean;
  notes: string;
};

export type FieldErrors = Partial<Record<keyof BookingRequest | "consent", string>>;

const str = (v: FormDataEntryValue | null, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Today's date in the Philippines (UTC+8), as YYYY-MM-DD.
export function todayInManila(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600_000).toISOString().slice(0, 10);
}

export function parseBooking(form: FormData): {
  data: BookingRequest;
  errors: FieldErrors;
} {
  const data: BookingRequest = {
    name: str(form.get("name"), 100),
    participants: Number(str(form.get("participants"), 3)),
    date: str(form.get("date"), 10),
    time: str(form.get("time"), 60),
    services: form
      .getAll("services")
      .map((s) => str(s, 60))
      .filter((s) => (SERVICE_OPTIONS as readonly string[]).includes(s)),
    phone: str(form.get("phone"), 40),
    email: str(form.get("email"), 120),
    experience: str(form.get("experience"), 20),
    plasticFins: form.get("plasticFins") === "yes",
    bladeFins: form.get("bladeFins") === "yes",
    finSizes: str(form.get("finSizes"), 100),
    maskSnorkel: form.get("maskSnorkel") === "yes",
    notes: str(form.get("notes"), 2000),
  };

  const errors: FieldErrors = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (
    !Number.isInteger(data.participants) ||
    data.participants < 1 ||
    data.participants > MAX_PARTICIPANTS
  )
    errors.participants = `Enter a number from 1 to ${MAX_PARTICIPANTS}.`;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date)) errors.date = "Please choose a date.";
  else if (data.date < todayInManila()) errors.date = "Please choose today or a later date.";
  if (data.services.length === 0) errors.services = "Choose at least one service.";
  if (data.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Please enter a contact number (WhatsApp if you have it).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!(EXPERIENCE_OPTIONS as readonly string[]).includes(data.experience))
    errors.experience = "Please choose your experience level.";
  if (form.get("consent") !== "yes")
    errors.consent = "Please agree so we can use these details for your booking.";

  return { data, errors };
}

const yn = (b: boolean) => (b ? "Y" : "N");

// Same layout as the WhatsApp booking template.
export function formatBooking(b: BookingRequest): string {
  return [
    `Name: ${b.name}`,
    `No. of Participants: ${b.participants}`,
    `Preferred Date & Time: ${b.date}${b.time ? `, ${b.time}` : ""}`,
    `Selected Service(s): ${b.services.join(", ")}`,
    `Contact Number: ${b.phone}`,
    `Email Address: ${b.email}`,
    `Level of Freediving Experience: ${b.experience}`,
    "",
    "Gear Rental",
    `Plastic Fins: ${yn(b.plasticFins)}`,
    `Fiberglass/Carbonfiber Fins: ${yn(b.bladeFins)}`,
    `Size/s: ${b.finSizes || "-"}`,
    `Mask & Snorkel: ${yn(b.maskSnorkel)}`,
    "",
    `Additional Notes: ${b.notes || "-"}`,
  ].join("\n");
}
