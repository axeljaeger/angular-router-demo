import { Component, inject } from '@angular/core';
import { Booking } from './booking';

@Component({
  selector: 'app-booking-summary',
  templateUrl: './booking-summary.html',
})
export class BookingSummary {
  protected readonly booking = inject(Booking);
}
