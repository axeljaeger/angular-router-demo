import { Component, DestroyRef, Service, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, type Routes } from '@angular/router';
import { HUTS } from '../huts/huts';

let created = 0;
const destroyed = signal(0);

// #region store
/** Exists only while one of the booking routes is active. */
@Service({ autoProvided: false })
export class Booking {
  readonly number = ++created;
  readonly hut = signal(HUTS[0]!);
  readonly nights = signal(1);

  constructor() {
    inject(DestroyRef).onDestroy(() => destroyed.update((count) => count + 1));
  }
}
// #endregion store

@Component({
  selector: 'app-booking-frame',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="tabs">
      <a routerLink="hut" routerLinkActive="active" ariaCurrentWhenActive="step" scroll="manual" i18n="@@scope.hut">1. Hut</a>
      <a routerLink="nights" routerLinkActive="active" ariaCurrentWhenActive="step" scroll="manual" i18n="@@scope.nights">2. Nights</a>
      <a routerLink="summary" routerLinkActive="active" ariaCurrentWhenActive="step" scroll="manual" i18n="@@scope.summary">3. Summary</a>
    </nav>
    <router-outlet />
    <a class="button" routerLink="../cancelled" scroll="manual" i18n="@@scope.cancel">Cancel booking</a>
  `,
})
export class BookingFrame {}

@Component({
  selector: 'app-booking-hut',
  template: `
    <div class="picks">
      @for (hut of huts; track hut.id) {
        <button type="button" [attr.aria-pressed]="hut === booking.hut()" (click)="booking.hut.set(hut)">{{ hut.name }}</button>
      }
    </div>
  `,
})
export class BookingHut {
  protected readonly booking = inject(Booking);
  protected readonly huts = HUTS;
}

@Component({
  selector: 'app-booking-nights',
  template: `
    <label class="field">
      <span i18n="@@scope.howMany">How many nights?</span>
      <input type="number" min="1" max="14" [value]="booking.nights()" (input)="booking.nights.set(box.valueAsNumber || 1)" #box />
    </label>
  `,
})
export class BookingNights {
  protected readonly booking = inject(Booking);
}

@Component({
  selector: 'app-booking-summary',
  template: `
    <p data-testid="summary" i18n="@@scope.summaryText">Booking object no. {{ booking.number }}: {{ booking.hut().name }}, nights: {{ booking.nights() }}</p>
  `,
})
export class BookingSummary {
  protected readonly booking = inject(Booking);
}

@Component({
  selector: 'app-booking-cancelled',
  imports: [RouterLink],
  template: `
    <p data-testid="lifetime" i18n="@@scope.lifetime">Booking objects created: {{ created() }}, destroyed: {{ destroyed() }}</p>
    <a class="button" routerLink="../booking" scroll="manual" i18n="@@scope.again">Start a new booking</a>
  `,
})
export class BookingCancelled {
  protected readonly created = computed(() => created);
  protected readonly destroyed = destroyed;
}

// #region routes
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
// #endregion routes
