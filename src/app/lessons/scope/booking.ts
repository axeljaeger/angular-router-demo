import { DestroyRef, Service, inject, signal } from '@angular/core';
import { HUTS } from '../../huts/huts';

/** Counts for the demo how many bookings came and went. */
export const bookings = { created: signal(0), destroyed: signal(0) };

/** Exists only while one of the booking routes is active. */
@Service({ autoProvided: false })
export class Booking {
  readonly number: number;
  readonly hut = signal(HUTS[0]!);
  readonly nights = signal(1);

  constructor() {
    bookings.created.update((count) => count + 1);
    this.number = bookings.created();
    inject(DestroyRef).onDestroy(() => bookings.destroyed.update((count) => count + 1));
  }
}
