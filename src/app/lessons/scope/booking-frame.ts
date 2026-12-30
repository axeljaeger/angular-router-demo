import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-booking-frame',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './booking-frame.html',
})
export class BookingFrame {}
