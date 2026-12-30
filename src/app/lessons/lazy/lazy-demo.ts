import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LoadState } from './load-state';
import { Plugins } from './plugins';

@Component({
  selector: 'app-lazy-demo',
  imports: [LoadState, RouterLink, RouterOutlet],
  templateUrl: './lazy-demo.html',
})
export class LazyDemo {
  private readonly plugins = inject(Plugins);
  protected readonly installed = computed(() => this.plugins.installed().length > 0);
  protected readonly pages = computed(() => [
    { path: 'flora', name: $localize`:@@lazy.flora:Alpine flowers (preloaded)` },
    { path: 'knots', name: $localize`:@@lazy.knots:Knots (on demand)` },
    ...this.plugins.installed().map(({ path }) => ({ path: path!, name: $localize`:@@lazy.marmots:Marmots (plugin)` })),
  ]);

  protected install(): void {
    // The description could just as well come from a server.
    this.plugins.install({ path: 'marmots', loadComponent: () => import('./marmots') });
  }
}
