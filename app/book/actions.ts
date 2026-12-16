"use server";

import { type Booking, bookingDays, bookingDownpayment, type FieldErrors, parseBooking, shortDate } from "@/lib/booking-request";
import { site } from "@/lib/site-data";
import { getAvailability } from "@/lib/blocked-dates";
import { notifyBooking } from "@/lib/notify";

export type BookingState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "error" }
  | {
      status: "sent";
      name: string;
      downpayment: number;
      receiptSent: boolean;
      // Messenger/Instagram only let the shop reply after the guest messages
      // first, so the thank-you screen asks them to start the chat.
      chat?: { method: "Messenger" | "Instagram"; url: string; message: string };
    };

const MIN_FILL_MS = 3000;

export async function submitBooking(
  _prev: BookingState,
  form: FormData
): Promise<BookingState> {
  // Spam checks: bots fill the hidden "website" field or submit instantly.
  // Pretend success so they don't retry.
  const startedAt = Number(form.get("startedAt"));
  if (form.get("website") || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "sent", name: "", downpayment: 0, receiptSent: false };
  }

  const { blocked, spotsLeft, limits } = await getAvailability();
  const { data, errors } = await parseBooking(form, blocked, spotsLeft, limits);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const { ok } = await notifyBooking(data);
  if (!ok) return { status: "error" };

  return {
    status: "sent",
    name: data.contactName,
    downpayment: bookingDownpayment(data),
    receiptSent: Boolean(data.receipt),
    chat: startChat(data),
  };
}

function startChat(b: Booking) {
  const method = b.contactMethod;
  if (method !== "Messenger" && method !== "Instagram") return undefined;
  const days = bookingDays(b);
  const pax = b.people.length;
  const when =
    days.length === 1 ? shortDate(days[0].date) : `${days.length} days from ${shortDate(days[0].date)}`;
  const message = `Hi Swake! I just sent a booking request on your website: ${pax} ${pax === 1 ? "person" : "people"}, ${when}. Name: ${b.contactName}.`;
  const url = method === "Messenger" ? site.contact.facebook : site.contact.instagram;
  return { method, url, message } as const;
}
