// Booking links. Kept separate from site-data.ts so client components
// (the mobile booking bar) don't pull the whole data file into the bundle.

export const WHATSAPP_NUMBER = "639066293634";

export type BookingTopic =
  | "general"
  | "intro"
  | "fundive"
  | "lineTraining"
  | "courses";

// Booking form pre-filled into WhatsApp. Visitors fill in the blanks;
// "Selected Service(s)" is pre-filled from the page they booked from.
export function bookingForm(service = "") {
  return [
    "Name:",
    "No. of Participants:",
    "Preferred Date & Time:",
    `Selected Service(s):${service ? ` ${service}` : ""}`,
    "Contact Number:",
    "Email Address:",
    "Level of Freediving Experience:",
    "(1st time/ Beginner / Certified)",
    "Gear Rental (Optional)",
    "Plastic Fins (Y/N):",
    "Fiberglass/Carbonfiber Fins (Y/N):",
    "Size/s:",
    "Mask & Snorkel (Y/N):",
    "Additional Notes for Us:",
    "(e.g., health concerns, special requests, etc)",
  ].join("\n");
}

const topicServices: Record<BookingTopic, string> = {
  general: "",
  intro: "Intro to Freediving",
  fundive: "Fundive with Guide",
  lineTraining: "Line Training",
  courses: "Molchanovs Course (Wave 1 / 2 / 3)",
};

export const bookingMessages: Record<BookingTopic, string> = {
  general: bookingForm(topicServices.general),
  intro: bookingForm(topicServices.intro),
  fundive: bookingForm(topicServices.fundive),
  lineTraining: bookingForm(topicServices.lineTraining),
  courses: bookingForm(topicServices.courses),
};

export function courseMessage(courseTitle: string) {
  return bookingForm(courseTitle);
}

export function whatsappLink(message?: string) {
  const base = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;
  return message ? `${base}&text=${encodeURIComponent(message)}` : base;
}

export function whatsappLinkFor(topic: BookingTopic) {
  return whatsappLink(bookingMessages[topic]);
}

// Online booking form link, with the page's service pre-ticked.
const bookingPageParam: Record<BookingTopic, string> = {
  general: "",
  intro: "intro",
  fundive: "fundive",
  lineTraining: "line-training",
  courses: "courses",
};

export function bookingPageFor(topic: BookingTopic) {
  const param = bookingPageParam[topic];
  return param ? `/book?service=${param}` : "/book";
}

// e.g. "Molchanovs Wave 2" -> /book?service=wave-2
export function bookingPageForCourse(courseTitle: string) {
  const wave = courseTitle.match(/Wave\s*([123])/i)?.[1];
  return wave ? `/book?service=wave-${wave}` : bookingPageFor("courses");
}

// Which booking message the mobile bar uses on each page.
export function topicForPath(pathname: string): BookingTopic {
  if (pathname.startsWith("/services/intro-to-freediving")) return "intro";
  if (pathname.startsWith("/services/fundive-with-guide")) return "fundive";
  if (pathname.startsWith("/services/line-training")) return "lineTraining";
  if (pathname.startsWith("/services/courses")) return "courses";
  return "general";
}
