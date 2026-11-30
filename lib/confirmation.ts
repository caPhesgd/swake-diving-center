// Client confirmation message, sent by the shop after confirming a booking
// (and saving the calendar event / sending the invite). Opened pre-filled
// from buttons in the booking notification; the shop reviews and sends it.

import type { BookingRequest } from "@/lib/booking-request";
import { diveStartMinutes, pickupMinutes, sessionSlot, timeLabel } from "@/lib/calendar";
import { site } from "@/lib/site-data";

// Meeting point (Google Maps)
export const MEETING_POINT_URL = "https://maps.app.goo.gl/8EbhtQJHP1f46hYx9";

// "12NN - 1 PM" for morning sessions, "5 - 6 PM" for afternoon ones
function finishLabel(end: number) {
  if (end === 12) return "12NN - 1 PM";
  return end > 12 ? `${end - 12} - ${end - 11} PM` : `${end} - ${end + 1} AM`;
}

// "NOV 28, 2026"
function upperDate(date: string) {
  const d = new Date(`${date}T12:00:00+08:00`);
  const month = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", month: "short" }).format(d).toUpperCase();
  return `${month} ${Number(date.slice(8, 10))}, ${date.slice(0, 4)}`;
}

export function confirmationMessage(b: BookingRequest, channel: "chat" | "email" = "chat") {
  const firstName = b.contactName.trim().split(/\s+/)[0] || b.contactName;
  const slot = sessionSlot(b);
  const start = timeLabel(diveStartMinutes(b));
  const withPickup = !!b.transport && b.transport !== "none";
  const meal = slot
    ? `Skip coffee & big meals before diving. Fruits, oatmeal, and water are enough. We’ll finish around ${finishLabel(slot.end)}, so you can enjoy a big meal after.`
    : "Skip coffee & big meals before diving. Fruits, oatmeal, and water are enough, and you can enjoy a big meal after the session.";
  const help =
    channel === "chat"
      ? "If you have any questions or need assistance, feel free to message us here."
      : `If you have any questions or need assistance, feel free to reply to this email or message us on WhatsApp at ${site.contact.phone}.`;

  return [
    `Hi ${firstName}, you're all set!`,
    "",
    ...(withPickup
      ? [
          // With transport: pickup at their accommodation, 30 minutes before the dive starts.
          `We'll pick you up tentatively at ${timeLabel(pickupMinutes(b))} on ${upperDate(b.date)} at your location/accommodation (${b.pickupLocation}), 30 minutes before the dive starts at ${start}.`,
        ]
      : [
          `We'll meet and start tentatively at ${start} on ${upperDate(b.date)} at this location:`,
          `${MEETING_POINT_URL}.`,
        ]),
    "",
    "We have also sent an invitation to your Google Calendar through your email.",
    "",
    "PRE-DIVE GUIDELINES:",
    "✅ Avoid alcohol & dairy a day or night before the dive, both increase mucus production, making equalization harder.",
    `✅ ${meal}`,
    "✅ If you have gears like masks, snorkel, fins, wet suit or rash guard, please bring them.",
    "✅ Pack essentials: Sunscreen, towel, and enough water for the day.",
    "✅ Download GoPro QUIK App for easy file transfers of your photos & videos after the dive.",
    "",
    help,
    "",
    "Thank you, and see you soon! 🌊🐠",
  ].join("\n");
}

// International WhatsApp number from what the guest typed:
// "+45 26 81 57 26" → 4526815726, "0917 123 4567" → 639171234567 (PH local).
export function whatsappNumber(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (/^0\d{10}$/.test(digits)) return `63${digits.slice(1)}`; // 09xx xxx xxxx
  if (/^9\d{9}$/.test(digits)) return `63${digits}`; // 9xx xxx xxxx
  return digits.length >= 8 ? digits : null;
}

export function whatsappConfirmationLink(b: BookingRequest): string | null {
  const number = whatsappNumber(b.phone);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(confirmationMessage(b, "chat"))}`;
}

// Messenger chat link from what the guest typed, when it contains a username:
// "facebook.com/juan.delacruz", "m.me/juan.delacruz" → https://m.me/juan.delacruz
export function messengerLink(handle: string): string | null {
  const m = handle.match(/(?:facebook\.com|fb\.com|m\.me|messenger\.com\/t)\/([A-Za-z0-9.]{3,50})(?:[/?#]|$)/i);
  if (!m || /^(profile\.php|people|share)$/i.test(m[1])) return null;
  return `https://m.me/${m[1]}`;
}

// The button for the guest's chosen channel. WhatsApp opens with the message typed;
// Instagram and Messenger only open the chat (they don't accept pre-filled text),
// so the shop pastes the message from the copy box.
export function chatConfirmation(b: BookingRequest): { label: string; url: string | null; prefilled: boolean } {
  switch (b.contactMethod ?? "WhatsApp") {
    case "Instagram":
      return { label: "💬 Open Instagram chat", url: b.contactHandle ? `https://ig.me/m/${b.contactHandle}` : null, prefilled: false };
    case "Messenger":
      return { label: "💬 Open Messenger chat", url: messengerLink(b.contactHandle ?? ""), prefilled: false };
    default:
      return { label: "💬 Send on WhatsApp", url: whatsappConfirmationLink(b), prefilled: true };
  }
}

export function emailConfirmationLink(b: BookingRequest): string {
  const subject = `You're all set! Swake Freedivers – ${upperDate(b.date)}`;
  const enc = (s: string) => encodeURIComponent(s).replace(/%0A/g, "%0D%0A");
  return `mailto:${encodeURIComponent(b.email)}?subject=${enc(subject)}&body=${enc(confirmationMessage(b, "email"))}`;
}
