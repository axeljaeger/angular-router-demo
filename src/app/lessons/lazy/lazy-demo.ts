import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LoadState } from './load-state';

@Component({
  selector: 'app-lazy-demo',
  imports: [LoadState, RouterLink, RouterOutlet],
  templateUrl: './lazy-demo.html',
})
export class LazyDemo {
  protected readonly pages = [
    { path: 'flora', name: $localize`:@@lazy.flora:Alpine flowers (preloaded)` },
    { path: 'knots', name: $localize`:@@lazy.knots:Knots (on demand)` },
  ];
}
