import { Service, signal } from '@angular/core';
import { HUTS } from '../../app/huts/huts';

@Service()
export class Booking {
  readonly hut = signal(HUTS[0]!);
  readonly nights = signal(1);

  /** Has to be called whenever the wizard is left. */
  reset(): void {
    this.hut.set(HUTS[0]!);
    this.nights.set(1);
  }
}
