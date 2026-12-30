import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet, isActive } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-active-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './active-demo.html',
})
export class ActiveDemo {
  private readonly router = inject(Router);

  // Signals. True for "huts" and everything below it.
  protected readonly inHuts = isActive('/active/huts', this.router);
  // Only for the page itself.
  protected readonly onOverview = isActive('/active/huts', this.router, {
    paths: 'exact',
  });

  protected readonly huts = HUTS;
}
