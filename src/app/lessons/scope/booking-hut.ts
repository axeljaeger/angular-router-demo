import { Component, inject } from '@angular/core';
import { HUTS } from '../../huts/huts';
import { Booking } from './booking';

@Component({
  selector: 'app-booking-hut',
  templateUrl: './booking-hut.html',
})
export class BookingHut {
  protected readonly booking = inject(Booking);
  protected readonly huts = HUTS;
}
