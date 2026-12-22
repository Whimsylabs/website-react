# SM72 meetings

The GitHub Pages build works without an API. In that mode the visitor chooses an in-person appointment or online demo and opens an addressed draft with their name, email and preferred time. The visitor must send the email. The team must reply. No calendar slot is reserved.

To offer actual bookings, use one Google Apps Script web app for both meeting types. No PC or server-side page rendering is needed. The website never receives Google credentials or permission to read events.

## Set up the service

1. Choose an organiser account with Google Calendar, email and Google Meet enabled. Use a test calendar and test mailbox first. Only the calendar identified below blocks slots. Put commitments and breaks on that calendar as busy events.
2. Create a standalone [Apps Script project](https://script.google.com/), use the V8 runtime and set its time zone to **Europe/London**. Copy [Code.gs](Code.gs) into the script editor. Under Services enable the [advanced Calendar service](https://developers.google.com/apps-script/advanced/calendar), v3. If using a standard Cloud project also enable the Calendar API.
3. Create a managed [Cloudflare Turnstile widget](https://developers.cloudflare.com/turnstile/get-started/) for the exact website hostname. Configure Script Properties in Apps Script. Set `CALENDAR_ID` to the actual calendar ID, `HOSTNAME` to the allowed hostname such as `whimsylabs.ai` without a scheme or slash, and `TURNSTILE_SECRET` to the private widget secret. Never put that secret in GitHub Pages, URLs or the website repository.
4. Authorise the script as organiser and [deploy a web app](https://developers.google.com/apps-script/guides/web) running as that organiser with access for anyone, including signed-out visitors. If the organisation blocks anonymous access, leave booking disabled. A development URL or a sign-in page will not work. When changing the script, update the existing deployment to a new version.
5. For a local test put `REACT_APP_BETT_BOOKING_URL` (the deployed HTTPS URL ending in `/exec`) and `REACT_APP_BETT_TURNSTILE_KEY` (the public site key) in the ignored `.env.local` and rebuild. Use a separate test widget, host and deployment. The request uses a simple text POST with a JSON body and follows the Apps Script response redirect. Check that the browser can read JSON from the intended origin in a signed-out session. Keep the email option if this fails.
6. After testing, configure those two **public** values as GitHub Actions repository variables for the production build. Both Pages workflows read them. Build and release separately. To return to email requests remove either variable and rebuild.

## Booking rules and limits

- London time, 10am to 4pm. Stand SM72 runs 20–22 January 2027 in 15-minute slots. Google Meet demos start Monday 25 January and run weekdays in 30-minute slots. The picker shows up to 56 days ahead with a ten-minute lead time. Times include the start and exclude the end.
- The script lists free slots, checks [Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/) including hostname and action, and sends a ten-minute code. Five incorrect attempts exhaust the code. A new request has a one-minute cooldown. The script caps verification emails at three per address and 60 overall until the counters expire after an hour of inactivity. It also checks remaining mail quota.
- The code binds the visitor and time to the pending request. Confirmation checks the current schedule and free/busy again under a script lock before inserting a private event and requesting a guest invitation. The online event requests a Google Meet link. Verify conference provisioning for the chosen calendar. Reschedule or cancel through Google Calendar.
- Availability can be cached for 60 seconds. Apps Script cache entries can disappear early. Rate limits and recent-booking holds are best effort. The lock serialises this script's writes only. Other calendar writers can still race. Bot protection limits successful misuse, but a flood can still exhaust Apps Script quotas.
- Review the privacy notice and retention settings before enabling. Name and email go to the organiser's Google account. Pending details are cached for verification and confirmed details are stored on the calendar. The website uses Turnstile for meeting bookings only. School and pilot enquiries continue to use their existing separate forms.

## Verification

Run `node --test docs/bett-stand/booking/booking.test.js` from the repo root. The tests stub Google and Cloudflare. Before launch, verify a blocked slot, an expired or incorrect code, two visitors selecting the same time, and one real invitation of each kind on a test calendar. Confirm the online invite has a working Meet link and the in-person invite says SM72. Check the UK clock on a device in another time zone.
