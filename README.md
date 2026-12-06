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
| `BOOKING_BLOCK_CALENDAR_ICS` | private iCal address of the "Swake blocking" Google Calendar (see below) |

### Blocking dates

Days the shop is full or closed are crossed out on the booking form and
refused if submitted. They come from a separate Google Calendar
("Swake blocking"): **any event on it blocks the day(s) it covers**:
all-day, multi-day, timed or repeating ("closed every Monday").

The event title says what is blocked:

| Title contains | Blocks |
|---|---|
| no service name (`BLOCKED`, `Closed`, `Typhoon`…) | the whole day (crossed out) |
| `intro` | Intro to Freediving |
| `fundive` / `fun dive` | Fundive with Guide |
| `line` | Line Training |
| `wave`, `course` or `certification` | all Molchanovs courses |

Several at once work too (`Intro + Line training full`). Days with only
some services blocked get a dot; guests who pick a blocked service see
"… isn't available on Sat, Dec 12" and can't send until they change it.
The site re-reads it every 5 minutes. Only the dates reach the website;
event titles and notes stay private. Code: `lib/blocked-dates.ts`,
`app/book/date-picker.tsx`.

Setup: Google Calendar → create a calendar "Swake blocking" → its
Settings → *Integrate calendar* → copy **Secret address in iCal format** →
paste it into `BOOKING_BLOCK_CALENDAR_ICS` in Vercel, then redeploy.
Keep that address private. If it is missing or can't be read, no dates
are blocked and bookings work as before.

## Dive sites (`/dive-sites`)

The page is built from **`lib/dive-sites.ts`**: one entry per site (name,
season `amihan`/`habagat`, Google Maps link, optional description, photo
file names). Instructions are at the top of that file.

Add photos with the script (converts HEIC/JPG/PNG to WebP, max 2000px,
removes GPS/metadata, numbers the files, prints what to paste):

```bash
python3 scripts/add_dive_site_photos.py <slug> land       ~/Downloads/photo.HEIC
python3 scripts/add_dive_site_photos.py <slug> underwater ~/Downloads/a.jpg ~/Downloads/b.jpg
```

iPhone HEIC photos need `pip install --user pillow-heif` once.
