import { Component, inject } from '@angular/core';
import { Booking } from './booking';

@Component({
  selector: 'app-booking-nights',
  templateUrl: './booking-nights.html',
})
export class BookingNights {
  protected readonly booking = inject(Booking);
}
