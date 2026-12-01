/**
 * Booking-engine links.
 *
 * The availability form (src/components/BookingForm.astro) builds full links
 * with dates. These helpers build date-less links for "Book this room" and
 * "Book this offer" buttons, adding the room or promo code your engine expects.
 * Configure everything in src/site.config.ts → `booking`.
 */
import { site } from '../site.config';

export interface BookingLinkOptions {
  room?: string;
  promo?: string;
}

export function bookingLink({ room, promo }: BookingLinkOptions = {}): string {
  const { engineUrl, extraParams, params } = site.booking;
  const link = new URL(engineUrl);
  for (const [key, value] of Object.entries(extraParams)) link.searchParams.set(key, value);
  if (room && params.room) link.searchParams.set(params.room, room);
  if (promo && params.promo) link.searchParams.set(params.promo, promo);
  return link.toString();
}

/** Attributes for links that leave the site for the booking engine. */
export function bookingTarget(): { target?: string; rel: string } {
  return site.booking.newTab ? { target: '_blank', rel: 'noopener' } : { rel: 'nofollow' };
}
