import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

interface PageState {
  reservation?: { hut: string; nights: number };
}

@Component({
  selector: 'app-reserved',
  imports: [RouterLink],
  templateUrl: './reserved.html',
})
export class Reserved {
  // Belongs to this history entry. Also there after a reload.
  private readonly state = inject(Location).getState() as PageState | null;
  protected readonly reservation = this.state?.reservation;
}
