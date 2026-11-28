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

import {
  type BookingRequest,
  bookingSubject,
  downpaymentFor,
  formatBooking,
  type Receipt,
} from "@/lib/booking-request";
import { formatPeso, paymentInstructionsText } from "@/lib/payment";

const DEFAULT_TO = "swakefreediver@gmail.com";
const DEFAULT_FROM = "Swake Bookings <onboarding@resend.dev>";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

const toBase64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64");

async function sendEmail(params: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  attachment?: Receipt;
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
      ...(params.attachment
        ? {
            attachments: [
              { filename: params.attachment.filename, content: toBase64(params.attachment.data) },
            ],
          }
        : {}),
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

function telegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) throw new Error("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set");
  return { token, chatId };
}

async function sendTelegram(text: string, receipt?: Receipt): Promise<void> {
  const { token, chatId } = telegramConfig();

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Telegram ${res.status}: ${await res.text()}`);

  // The receipt follows as a document (keeps full quality for any file type).
  // A failure here doesn't fail the alert above; the email also carries it.
  if (receipt) {
    const body = new FormData();
    body.append("chat_id", chatId);
    body.append("caption", "Downpayment receipt for the booking above");
    body.append("document", new Blob([receipt.data], { type: receipt.type }), receipt.filename);
    const doc = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(20_000),
    });
    if (!doc.ok) console.error(`Telegram receipt upload failed ${doc.status}: ${await doc.text()}`);
  }
}

function guestConfirmationText(b: BookingRequest, summary: string) {
  const total = downpaymentFor(b.participants);
  const payment = !total
    ? "No downpayment is needed for certification courses. We'll send you the rate and schedule."
    : b.receipt
    ? `We received your downpayment receipt (${formatPeso(total)}). Thank you!`
    : paymentInstructionsText(total);

  return [
    `Hi ${b.contactName},`,
    "",
    "Thanks for your booking request! We'll check availability and sea conditions and get back to you by WhatsApp or email to confirm.",
    "",
    payment,
    "",
    "Here's what you sent us:",
    "",
    summary,
    "",
    "Swake Freedivers Siquijor",
    "WhatsApp: +63 906 629 3634",
  ].join("\n");
}

/**
 * Notify the shop by email and Telegram in parallel. Succeeds if at least one
 * admin channel delivered, so a Telegram outage doesn't lose the booking.
 */
export async function notifyBooking(b: BookingRequest): Promise<{ ok: boolean }> {
  const summary = formatBooking(b);

  const results = await Promise.allSettled([
    sendEmail({
      to: process.env.BOOKING_TO_EMAIL || DEFAULT_TO,
      subject: bookingSubject(b),
      text: `${summary}\n\nReply to this email to answer ${b.contactName} directly.`,
      replyTo: b.email,
      attachment: b.receipt,
    }),
    sendTelegram(`📩 ${bookingSubject(b)}\n\n${summary}`, b.receipt),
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
      text: guestConfirmationText(b, summary),
      replyTo: process.env.BOOKING_TO_EMAIL || DEFAULT_TO,
    }).catch((err) => console.error("Guest confirmation failed:", err));
  }

  return { ok };
}
