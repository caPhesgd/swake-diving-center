// Server-only: sends booking notifications. Never import from a client component
// (it reads secret environment variables).
//
// Environment variables (set in Vercel → Project → Settings → Environment Variables):
//   RESEND_API_KEY            Resend API key (required for email)
//   BOOKING_TO_EMAIL          where bookings go (default swakefreediver@gmail.com)
//   BOOKING_FROM_EMAIL        sender, e.g. "Swake Bookings <bookings@swakefreedivers.com>"
//                             (default: Resend's test sender, which can only email
//                             the address the Resend account was created with)
//   BOOKING_GUEST_CONFIRMATION  "true" to also email the guest a confirmation
//                             (only after the domain is verified in Resend)
//   TELEGRAM_BOT_TOKEN        Telegram bot token (required for Telegram)
//   TELEGRAM_CHAT_ID          chat that receives the alerts

import { type BookingRequest, formatBooking } from "@/lib/booking-request";

const DEFAULT_TO = "swakefreediver@gmail.com";
const DEFAULT_FROM = "Swake Bookings <onboarding@resend.dev>";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

async function sendEmail(params: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.BOOKING_FROM_EMAIL || DEFAULT_FROM,
      to: [params.to],
      subject: params.subject,
      text: params.text,
      html: `<pre style="font-family:inherit;font-size:15px;white-space:pre-wrap">${escapeHtml(params.text)}</pre>`,
      ...(params.replyTo ? { reply_to: params.replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set");

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);
}

/**
 * Notify the shop by email and Telegram in parallel. Succeeds if at least one
 * admin channel delivered, so a Telegram outage doesn't lose the booking.
 */
export async function notifyBooking(b: BookingRequest): Promise<{ ok: boolean }> {
  const summary = formatBooking(b);
  const subject = `New booking request: ${b.services.join(", ")} on ${b.date} (${b.participants} pax)`;

  const results = await Promise.allSettled([
    sendEmail({
      to: process.env.BOOKING_TO_EMAIL || DEFAULT_TO,
      subject,
      text: `${summary}\n\nReply to this email to answer ${b.name} directly.`,
      replyTo: b.email,
    }),
    sendTelegram(`📩 New booking request\n\n${summary}`),
  ]);

  results.forEach((r, i) => {
    if (r.status === "rejected") {
      console.error(`Booking notification ${i === 0 ? "email" : "telegram"} failed:`, r.reason);
    }
  });

  const ok = results.some((r) => r.status === "fulfilled");

  if (ok && process.env.BOOKING_GUEST_CONFIRMATION === "true") {
    await sendEmail({
      to: b.email,
      subject: "We received your booking request – Swake Freedivers Siquijor",
      text: `Hi ${b.name},\n\nThanks for your booking request! We'll check availability and conditions and get back to you by WhatsApp or email to confirm.\n\nHere's what you sent us:\n\n${summary}\n\nSwake Freedivers Siquijor\nWhatsApp: +63 906 629 3634`,
      replyTo: process.env.BOOKING_TO_EMAIL || DEFAULT_TO,
    }).catch((err) => console.error("Guest confirmation failed:", err));
  }

  return { ok };
}
