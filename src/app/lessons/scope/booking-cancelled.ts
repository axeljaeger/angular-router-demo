import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { bookings } from './booking';

@Component({
  selector: 'app-booking-cancelled',
  imports: [RouterLink],
  templateUrl: './booking-cancelled.html',
})
export class BookingCancelled {
  protected readonly bookings = bookings;
}
