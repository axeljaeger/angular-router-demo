import { Component, DestroyRef, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Booking } from './booking';

@Component({
  selector: 'app-booking-frame',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './booking-frame.html',
})
export class BookingFrame {
  constructor() {
    const booking = inject(Booking);
    inject(DestroyRef).onDestroy(() => booking.reset());
  }
}
