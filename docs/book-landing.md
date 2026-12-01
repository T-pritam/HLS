# /sip: the free 30-minute mentorship call (sales script page, v2, Nov 2026)

The ad landing page for CA students who have failed, Inter or Final. It is the
"HLS Sales Pitch: the base script" (19 Nov 2026, approved by CA Himakanth
Andhavarapu) set as a single-column letter, built to the developer handoff of
30 Nov 2026. One conversion: book the free 30-minute mentorship call (Calendly
popup). One secondary action: WhatsApp 70759 85970.

## Copy is locked

- All page copy lives in `lib/book/script.js`, word for word from the script.
  The approved text is in `docs/sip-script.txt`.
- The only strings not taken from the script are the hero block, the sticky
  label `Book free 30-min call`, the WhatsApp pre-filled message, and the layout
  labels the handoff spells out (`LAYOUT` in `script.js`).
- `node scripts/sip-copy-check.mjs` (against a running server) checks both ways:
  every script word is on the page in order, and every piece of page text is a
  script passage or an allowed string. Run it after any change to `/sip`.
- Copy changes come through Irfan; Himakanth approves all copy.

## Layout

| Path | What |
| --- | --- |
| `app/(book)/layout.js` | Root layout: two fonts (swap), metadata, Meta Pixel |
| `app/(book)/sip/page.js` | `/sip` (static) |
| `components/book/sip/SipPage.js` | Hero, S1 to S7, layout only |
| `components/book/sip/BookButton.js` | Every Book button: Calendly popup, plain link fallback |
| `components/book/sip/BookingListener.js` | Calendly on idle; on a booking: Pixel `Schedule` + save |
| `components/book/sip/StickyBar.js` | Bottom bar after the hero button, hidden from the final CTA on |
| `components/book/sip/client.js` | Pixel, UTM and Calendly helpers |
| `components/book/Header.js`, `Footer.js` | Logo only (not sticky); footer with Instagram, website, WhatsApp, Privacy |
| `app/api/book/booked` | Saves a Calendly booking as a lead (Redis, copied to the Sheet) |

The text column is 480px, which keeps lines to about 60 characters (median 57)
at 18px. Two font weights: 400 and 600.

No Lenis, no scroll-jacking, no animation: native scroll only, which behaves in
the Instagram and Facebook in-app browsers. The old A/B/C variants are gone:
`/sip?v=b` shows `/sip`, and `/sip/v/*` redirects to `/sip`.

## Configuration

Values come from environment variables through `lib/book/config.js`
(`.env.example` lists them). `NEXT_PUBLIC_*` values are baked in at build time,
so rebuild after changing them. In `next dev`, unset values show an orange TODO
marker; in production they are hidden.

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_CALLS_PER_WEEK` | The script's `[N]`. Until it is set, the page says "Only a few calls a week" and "a limited number of these calls" (temporary, agreed 1 Dec 2026; `WITHOUT_N` in `lib/book/script.js`) and the build warns. |
| (build log) | A production build also prints a `/sip launch check` warning for each of the Calendly link, Pixel ID, Google reviews link and Calendly token that is unset. |
| `NEXT_PUBLIC_CALENDLY_URL` | The free 30-minute call event. Unset: Book buttons open WhatsApp. |
| `CALENDLY_API_TOKEN` | Recommended: fills name, email, WhatsApp, CA level, attempts and time on each saved booking, and refuses fake ones. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel. Unset: no Pixel. |
| `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_GOOGLE_REVIEWS_URL` | The two proof buttons in S4. YouTube defaults to `@HIMLIFESCHOOL` (the channel on the home page, confirmed by the client); reviews unset: hidden (the script text stays). |
| `NEXT_PUBLIC_PRASHANT_VIDEO_URL` | Optional click-to-load video in Prashant's story card. None for now (client, 1 Dec 2026): leave unset. |

## Booking (Calendly)

- Every Book button opens the Calendly popup. Its `href` is the plain Calendly
  link, so booking still works if JavaScript fails; if the widget cannot load
  within 6 seconds the page goes to that link instead.
- Calendly's widget is fetched when the browser is idle, or on the first tap,
  never in the critical path. Its cookie banner is hidden (`hide_gdpr_banner=1`).
- All five UTM values on the page address (`utm_source`, `utm_medium`,
  `utm_campaign`, `utm_content`, `utm_term`) are passed into Calendly, so every
  booking in Calendly can be traced to its ad.
- When Calendly reports a booking (`calendly.event_scheduled`), the page fires
  the Pixel's `Schedule` event once (the invitee id is the event ID) and posts
  the booking to `POST /api/book/booked`. The lead is saved with status
  **Booked**, the UTMs, and `Page variant` = `sip/<button>` (hero, s2, s3, s4,
  s5, final, sticky), and copied to the Google Sheet. The same booking reported
  twice is saved once. Without `CALENDLY_API_TOKEN` the row has no student
  details and its "Needs attention" column says "Not verified with Calendly".
- Bookings that skip the popup (a tap before the page's scripts have loaded,
  or the 6-second fallback to calendly.com) are still made in Calendly but do
  not fire `Schedule` and are not saved here.
- Calendly sends the confirmation and reminders and handles reschedules and
  cancellations. Cancellations are not reported back to the site.

### Calendly event settings (set in Calendly, not in the code)

- Event: free 30-minute mentorship call, 30 minutes.
- Invitee questions, 5 or fewer: full name, email (Calendly default),
  WhatsApp number (required), CA level (Inter / Final), attempts written so far.
  The server recognises the questions by the words "WhatsApp", "level"/"Inter"/
  "Final" and "attempt".
- Confirmation text: tell the student to bring their marksheets, and certified
  copies if they have them.
- Availability: enough slots for the season (the account showed slots only for
  1 to 3 Dec on 30 Nov 2026).

## Meta Pixel events

| Trigger | Event | Params |
| --- | --- | --- |
| Page load | `PageView` | |
| Any Book button | custom `BookCallClick` | `location`: hero, s2, s3, s4, s5, final, sticky |
| Any WhatsApp link | `Contact` | `location`: hero, final, sticky, footer |
| Calendly booking | `Schedule` | `location`; event ID = Calendly invitee id |

## Storage

`LEAD_STORE=redis` keeps leads in Redis: each call takes milliseconds, and it
is safe across several server processes. Use it on the server (`docs/vps-deploy.md`). With
`BOOK_SHEETS_URL` set, every lead is also copied to the Google Sheet in the
background. Setup: `docs/lead-storage-setup.md`.

`LEAD_STORE=google-sheets` uses the sheet alone as the store (Apps Script web
app). It works but is slow, about a second per call. Setup:
`docs/google-sheets-setup.md`, script: `scripts/google-sheets/Code.gs`.

`LEAD_STORE=local-json` writes `.data/book-store.json` (gitignored), with one
lock per process. It is for local development only and fails on Vercel, where
the file system is read-only. Swap
it for the chosen CRM or database by adding an adapter with the same methods
(listed in `lib/book/store/index.js`). If a save fails, the lead goes to
`.data/lead-fallback.ndjson` and is moved into the store on the next good save.

## Admin

With `BOOK_ADMIN_TOKEN` set (send it as `Authorization: Bearer …`):

- `GET /api/book/admin/leads` (all) or `?id=lead_…` (one)
- `PATCH /api/book/admin/leads` `{ leadId, status, owner, nextAction, note }`.
  Statuses: New, Booked, Attended, Blueprint delivered, In counselling, Enrolled, Closed.
- `POST /api/book/admin/sync-sheet`: copies every lead to the Google Sheet again
  (repair after a Sheets outage).

## Admin

With `BOOK_ADMIN_TOKEN` set (send it as `Authorization: Bearer …`):

- `GET /api/book/admin/leads` (all) or `?id=lead_…` (one)
- `PATCH /api/book/admin/leads` `{ leadId, status, owner, nextAction, note }`.
  Statuses: New, Booked, Attended, Blueprint delivered, In counselling, Enrolled, Closed.
- `POST /api/book/admin/sync-sheet`: copies every lead to the Google Sheet again
  (repair after a Sheets outage).

## Checks

```
npm run lint
NEXT_PUBLIC_CALLS_PER_WEEK=<n> npm run build   # warns if the number is unset
npx next start -p 3300
BASE_URL=http://localhost:3300 npm run check:sip-copy   # copy against the script
BASE_URL=http://localhost:3300 npm run test:book        # API cases (old form endpoints)
```

`test:book` needs `BOOK_ADMIN_TOKEN`. Run it against a copy whose
`BOOK_SHEETS_URL` is empty, or its "QA Test Student" leads land in the real sheet.

## Old form endpoints

`/api/book/lead`, `/api/book/scheduled` and `/sip/intake` belonged to the
previous details form. Nothing on `/sip` calls them now; they stay so intake
links already emailed to earlier leads keep working.
