// Booking links. Kept separate from site-data.ts so client components
// (the mobile booking bar) don't pull the whole data file into the bundle.

export const WHATSAPP_NUMBER = "639066293634";

export type BookingTopic =
  | "general"
  | "intro"
  | "fundive"
  | "lineTraining"
  | "courses";

// Pre-filled WhatsApp messages. Visitors only fill in the blanks, and you can
// tell from the message which page they booked from.
export const bookingMessages: Record<BookingTopic, string> = {
  general:
    "Hi Swake! I'd like to book a freediving session.\nPreferred date: \nNumber of people: ",
  intro:
    "Hi Swake! I'd like to book the Intro to Freediving (half day, 8AM–12NN).\nPreferred date: \nNumber of people: ",
  fundive:
    "Hi Swake! I'd like to book a Fundive with Guide.\nPreferred date: \nNumber of people: ",
  lineTraining:
    "Hi Swake! I'd like to book Line Training.\nPreferred date: \nNumber of sessions: ",
  courses:
    "Hi Swake! I'm interested in a Molchanovs course.\nWhich course (Wave 1 / 2 / 3): \nPreferred dates: \nI'm a local / foreign diver: ",
};

export function courseMessage(courseTitle: string) {
  return `Hi Swake! I'm interested in the ${courseTitle} course. Could you send me the rates and available dates?\nPreferred dates: \nI'm a local / foreign diver: `;
}

export function whatsappLink(message?: string) {
  const base = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}`;
  return message ? `${base}&text=${encodeURIComponent(message)}` : base;
}

export function whatsappLinkFor(topic: BookingTopic) {
  return whatsappLink(bookingMessages[topic]);
}

// Which booking message the mobile bar uses on each page.
export function topicForPath(pathname: string): BookingTopic {
  if (pathname.startsWith("/services/intro-to-freediving")) return "intro";
  if (pathname.startsWith("/services/fundive-with-guide")) return "fundive";
  if (pathname.startsWith("/services/line-training")) return "lineTraining";
  if (pathname.startsWith("/services/courses")) return "courses";
  return "general";
}
