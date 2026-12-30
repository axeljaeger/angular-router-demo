import { Service, signal } from '@angular/core';

export interface Reservation {
  hut: string;
  nights: number;
}

@Service()
export class Handover {
  readonly reservation = signal<Reservation | undefined>(undefined);
}
