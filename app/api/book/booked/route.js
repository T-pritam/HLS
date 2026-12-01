import { CALENDLY_EVENT_URI, CALENDLY_INVITEE_URI, recordCalendlyBooking } from '@/lib/book/booking';
import { calendlyBookingSchema } from '@/lib/book/schema';
import { json, rateLimited, readJson } from '@/lib/book/http';
import { log } from '@/lib/book/log';

export const runtime = 'nodejs';

/**
 * Called by /sip when the Calendly popup reports a booking. Saves it as a lead
 * (Redis, copied to the Google Sheet). Calendly holds the booking either way,
 * so a failure here never affects the student.
 */
export async function POST(request) {
  if (rateLimited(request, 'booked', { limit: 10, windowMs: 10 * 60 * 1000 })) {
    return json({ error: 'Too many requests.' }, 429);
  }
  const { body, error } = await readJson(request);
  if (error) return error;
  const parsed = calendlyBookingSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Invalid request.' }, 422);
  const input = parsed.data;
  if (
    !CALENDLY_EVENT_URI.test(input.eventUri) ||
    !CALENDLY_INVITEE_URI.test(input.inviteeUri) ||
    !input.inviteeUri.startsWith(`${input.eventUri}/`)
  ) {
    return json({ error: 'Invalid request.' }, 422);
  }
  try {
    const res = await recordCalendlyBooking(input);
    if (res.error) return json({ error: 'Not found.' }, 404);
    return json({ ok: true, created: res.created });
  } catch (err) {
    log.error('lead.calendly_booking_store_failed', { error: err.message });
    return json({ error: 'Saved in Calendly; not saved here.' }, 503);
  }
}
