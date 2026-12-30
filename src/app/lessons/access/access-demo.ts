import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Session } from './session';

@Component({
  selector: 'app-access-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './access-demo.html',
})
export class AccessDemo {
  protected readonly session = inject(Session);
  private readonly router = inject(Router);

  protected signOut(): void {
    this.session.role.set('visitor');
    // Same URL, but the guards decide again.
    void this.router.navigateByUrl(this.router.url, { onSameUrlNavigation: 'reload' });
  }
}
