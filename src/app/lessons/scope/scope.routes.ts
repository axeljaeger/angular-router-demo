import type { Routes } from '@angular/router';
import { Booking } from './booking';
import { BookingCancelled } from './booking-cancelled';
import { BookingFrame } from './booking-frame';
import { BookingHut } from './booking-hut';
import { BookingNights } from './booking-nights';
import { BookingSummary } from './booking-summary';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'booking' },
  {
    path: 'booking',
    component: BookingFrame,
    providers: [Booking],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'hut' },
      { path: 'hut', component: BookingHut },
      { path: 'nights', component: BookingNights },
      { path: 'summary', component: BookingSummary },
    ],
  },
  { path: 'cancelled', component: BookingCancelled },
] satisfies Routes;
