// Booking links. Kept separate from site-data.ts so client components
// (the mobile booking bar) don't pull the whole data file into the bundle.
//
// Booking happens through the online form at /book. WhatsApp is a plain
// contact channel (questions, and the fallback if the form can't send).

export const WHATSAPP_NUMBER = "639066293634";

export const whatsappLink = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;

export type BookingTopic =
  | "general"
  | "intro"
  | "fundive"
  | "lineTraining"
  | "courses";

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

// Which service the mobile booking bar pre-ticks on each page.
export function topicForPath(pathname: string): BookingTopic {
  if (pathname.startsWith("/services/intro-to-freediving")) return "intro";
  if (pathname.startsWith("/services/fundive-with-guide")) return "fundive";
  if (pathname.startsWith("/services/line-training")) return "lineTraining";
  if (pathname.startsWith("/services/courses")) return "courses";
  return "general";
}
