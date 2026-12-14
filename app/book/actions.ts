"use server";

import { bookingDownpayment, type FieldErrors, parseBooking } from "@/lib/booking-request";
import { getAvailability } from "@/lib/blocked-dates";
import { notifyBooking } from "@/lib/notify";

export type BookingState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "error" }
  | { status: "sent"; name: string; downpayment: number; receiptSent: boolean };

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
  };
}
