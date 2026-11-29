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

**Vercel → Project → Settings → Environment Variables**

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | API key from resend.com → API Keys |
| `BOOKING_TO_EMAIL` | `swakefreediver@gmail.com` (default if unset) |
| `TELEGRAM_BOT_TOKEN` | token from @BotFather |
| `TELEGRAM_CHAT_ID` | chat that receives alerts (see below) |
| `BOOKING_FROM_EMAIL` | after domain verification: `Swake Bookings <bookings@swakefreedivers.com>` |
| `BOOKING_GUEST_CONFIRMATION` | after domain verification: `true` (emails the guest a copy) |
| `BOOKING_CALENDAR_GUESTS` | staff emails, comma-separated, pre-invited on every "Add to Google Calendar" event (kept out of the code because this repo is public) |
