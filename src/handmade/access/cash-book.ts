import { Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Session } from '../../app/lessons/access/session';

@Component({
  selector: 'app-cash-book',
  template: `
    @if (session.role() === 'warden') {
      <h4>Cash book</h4>
      <p>412.50 taken today, mostly for apple strudel.</p>
    }
  `,
})
export class CashBook {
  protected readonly session = inject(Session);
  private readonly router = inject(Router);

  constructor() {
    // Every protected page needs this block.
    effect(() => {
      if (this.session.role() === 'warden') return;
      const returnTo = this.router.url;
      void this.router.navigate(['/access/login'], { queryParams: { returnTo }, replaceUrl: true });
    });
  }
}
