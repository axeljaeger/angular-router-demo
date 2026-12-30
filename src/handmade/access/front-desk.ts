import { Component, inject } from '@angular/core';
import { Session } from '../../app/lessons/access/session';

@Component({
  selector: 'app-front-desk',
  template: `
    @if (session.role() === 'warden') {
      <h4>Front desk, warden view</h4>
      <p>7 arrivals tonight. Room 3 needs a new lamp.</p>
    } @else {
      <h4>Front desk, visitor view</h4>
      <p>Ring the bell. Somebody will be with you after the soup.</p>
    }
  `,
})
export class FrontDesk {
  protected readonly session = inject(Session);
}
