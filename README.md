# Swake Diving Center

```bash
npm install
npm run dev
```

## Online booking form (`/book`)

Booking requests from the form are sent to the shop by **email** (via
[Resend](https://resend.com)) and **Telegram**, in parallel. A request
succeeds if at least one of the two is delivered. Code: `app/book/`,
`lib/booking-request.ts`, `lib/notify.ts`.

Set these in **Vercel → Project → Settings → Environment Variables**
(Production and Preview), then redeploy:

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from resend.com → API Keys |
| `BOOKING_TO_EMAIL` | `swakefreediver@gmail.com` (default if unset) |
| `TELEGRAM_BOT_TOKEN` | token from @BotFather |
| `TELEGRAM_CHAT_ID` | chat that receives alerts (see below) |
| `BOOKING_FROM_EMAIL` | after domain verification: `Swake Bookings <bookings@swakefreedivers.com>` |
| `BOOKING_GUEST_CONFIRMATION` | after domain verification: `true` (emails the guest a copy) |

**Resend:** sign up with `swakefreediver@gmail.com`. Until the domain is
verified, Resend can only send to that address, which is enough for the
shop notifications. To also email guests, add `swakefreedivers.com` in
Resend → Domains and copy the DNS records it shows into Vercel → Domains →
swakefreedivers.com → DNS Records, then set the last two variables above.

**Telegram:** message @BotFather, send `/newbot`, and copy the token. Send
any message to the new bot (or add it to a staff group and post there),
then open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy
`"chat":{"id": ...}` as `TELEGRAM_CHAT_ID`.
