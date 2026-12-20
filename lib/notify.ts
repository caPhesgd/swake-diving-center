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
//   BOOKING_CALENDAR_GUESTS   staff emails (comma-separated) pre-invited on the
//                             "Add to Google Calendar" event (lib/calendar.ts)

import {
  type Booking,
  bookingDays,
  bookingDownpayment,
  bookingSubject,
  formatBooking,
  type Receipt,
} from "@/lib/booking-request";
import { dayButtonLabel, googleCalendarLink } from "@/lib/calendar";
import { chatConfirmation, confirmationMessage, emailConfirmationLink, whatsappConfirmationLink } from "@/lib/confirmation";
import { formatPeso, paymentInstructionsText } from "@/lib/payment";

const DEFAULT_TO = "swakefreediver@gmail.com";
const DEFAULT_FROM = "Swake Bookings <onboarding@resend.dev>";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!
  );

const textToHtml = (text: string) =>
  `<pre style="font-family:inherit;font-size:15px;white-space:pre-wrap">${escapeHtml(text)}</pre>`;

const button = (url: string, label: string, bg: string, color = "#000") =>
  `<a href="${escapeHtml(url)}" style="display:inline-block;background:${bg};color:${color};font-weight:600;text-decoration:none;padding:12px 20px;border-radius:999px;margin:0 8px 8px 0">${label}</a>`;

const step = (title: string, hint: string) =>
  `<p style="margin:24px 0 8px;font-weight:700">${title}</p><p style="color:#64748b;font-size:13px;margin:0 0 10px">${hint}</p>`;

// After confirming: 1) save the calendar event (sends the invite), 2) send the client the confirmation.
const CHANNEL_COLOR: Record<string, string> = { WhatsApp: "#25D366", Instagram: "#E4405F", Messenger: "#1877F2" };

type CalendarLink = { label: string; url: string };

const actionsHtml = (a: {
  calendar: CalendarLink[];
  method: string;
  handle: string;
  chat: { label: string; url: string | null; prefilled: boolean };
  whatsapp: string | null;
  email: string;
  message: string;
}) =>
  step(
    a.calendar.length === 1 ? "1. Add to Google Calendar" : `1. Add to Google Calendar (one event per day, ${a.calendar.length} days)`,
    "After confirming the booking: check the pre-filled event, then Save and send the invite."
  ) +
  `<p style="margin:0">${a.calendar.map((c) => button(c.url, `📅 ${escapeHtml(c.label)}`, "#F15A24")).join("")}</p>` +
  step(
    `2. Send the client their confirmation (prefers ${escapeHtml(a.method)}${a.handle ? `: ${escapeHtml(a.handle)}` : ""})`,
    a.chat.prefilled
      ? "Opens a ready-to-send message: review it, then press send."
      : `${escapeHtml(a.method)} can't take a pre-filled message: open the chat, then paste the message below.`
  ) +
  `<p style="margin:0">${a.chat.url ? button(a.chat.url, a.chat.label, CHANNEL_COLOR[a.method] ?? "#25D366", a.method === "WhatsApp" ? "#000" : "#fff") : ""}` +
  `${a.method !== "WhatsApp" && a.whatsapp ? button(a.whatsapp, "💬 or WhatsApp", "#25D366") : ""}` +
  `${button(a.email, "✉️ Send by email", "#3AA0C8")}</p>` +
  `<p style="color:#64748b;font-size:13px;margin:12px 0 6px">Confirmation message to copy:</p>` +
  `<pre style="font-family:inherit;font-size:14px;white-space:pre-wrap;background:#f1f5f9;border-radius:12px;padding:14px;margin:0">${escapeHtml(a.message)}</pre>`;

// Telegram rejects very long button URLs; above this we send the alert without the button.
const TELEGRAM_MAX_BUTTON_URL = 2000;

const toBase64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64");

async function sendEmail(params: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  attachment?: Receipt;
  html?: string;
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
      html: params.html ?? textToHtml(params.text),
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

type TelegramButton = { text: string; url: string | null };

async function sendTelegram(text: string, receipt?: Receipt, wanted: TelegramButton[] = []): Promise<void> {
  const { token, chatId } = telegramConfig();

  // Only http(s) links that fit Telegram's button limit; anything else is reached via the email.
  const buttons = wanted.filter(
    (b): b is { text: string; url: string } => !!b.url && b.url.length <= TELEGRAM_MAX_BUTTON_URL
  );
  const missing = wanted.length > buttons.length;

  const send = (withButtons: boolean) =>
    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: withButtons && !missing ? text : `${text}\n\n📅 Calendar and confirmation links: see the booking email.`,
        disable_web_page_preview: true,
        ...(withButtons && buttons.length
          ? { reply_markup: { inline_keyboard: buttons.map((b) => [b]) } }
          : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

  const useButtons = buttons.length > 0;
  let res = await send(useButtons);
  if (!res.ok && useButtons) {
    console.error(`Telegram rejected the buttons (${res.status}): ${await res.text()}; resending without them`);
    res = await send(false);
  }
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

function guestConfirmationText(b: Booking, summary: string) {
  const total = bookingDownpayment(b);
  const payment = !total
    ? "No downpayment is needed for certification courses. We'll send you the rate and schedule."
    : b.receipt
    ? `We received your downpayment receipt (${formatPeso(total)}). Thank you!`
    : paymentInstructionsText(total, b.ref);

  return [
    `Hi ${b.contactName},`,
    "",
    ...(b.ref ? [`Your booking reference: ${b.ref}`, ""] : []),
    `Thanks for your booking request! We'll check availability and sea conditions and get back to you by ${b.contactMethod ?? "WhatsApp"} or email to confirm.`,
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
export async function notifyBooking(b: Booking): Promise<{ ok: boolean }> {
  const summary = formatBooking(b);
  const days = bookingDays(b);
  const bookedAt = new Date();
  const calendar: CalendarLink[] = days.map((d) => ({
    label: days.length === 1 ? "Add to Google Calendar" : dayButtonLabel(d),
    url: googleCalendarLink(d, bookedAt),
  }));
  const whatsappUrl = whatsappConfirmationLink(b);
  const chat = chatConfirmation(b);
  const method = b.contactMethod ?? "WhatsApp";
  const handle = method === "WhatsApp" ? "" : `${method === "Instagram" ? "@" : ""}${b.contactHandle ?? ""}`;
  const emailUrl = emailConfirmationLink(b);
  const message = confirmationMessage(b, "chat");
  const shopText = `${summary}\n\nReply to this email to answer ${b.contactName} directly.`;

  const results = await Promise.allSettled([
    sendEmail({
      to: process.env.BOOKING_TO_EMAIL || DEFAULT_TO,
      subject: bookingSubject(b),
      text: [
        shopText,
        "",
        "1. Add to Google Calendar (after confirming):",
        ...calendar.map((c) => (days.length === 1 ? c.url : `${c.label}: ${c.url}`)),
        "",
        `2. Send the client their confirmation (prefers ${method}${handle ? `: ${handle}` : ""}):`,
        chat.url ? `${method}: ${chat.url}` : `${method}: ${handle || "(no link, copy the message below)"}`,
        ...(method !== "WhatsApp" && whatsappUrl ? [`WhatsApp: ${whatsappUrl}`] : []),
        `Email: ${emailUrl}`,
        "",
        "Confirmation message to copy:",
        message,
      ].join("\n"),
      html: textToHtml(shopText) + actionsHtml({ calendar, method, handle, chat, whatsapp: whatsappUrl, email: emailUrl, message }),
      replyTo: b.email,
      attachment: b.receipt,
    }),
    sendTelegram(`📩 ${bookingSubject(b)}\n\n${summary}`, b.receipt, [
      ...calendar.map((c) => ({ text: `📅 ${c.label}`, url: c.url })),
      { text: method === "WhatsApp" ? "💬 Send confirmation on WhatsApp" : `💬 Open ${method} chat (paste confirmation)`, url: chat.url },
    ]),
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
