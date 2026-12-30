import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Handover } from './handover';

@Component({
  selector: 'app-reserved',
  imports: [RouterLink],
  templateUrl: './reserved.html',
})
export class Reserved {
  // Gone after a reload. After "back" still the latest one.
  protected readonly reservation = inject(Handover).reservation;
}
