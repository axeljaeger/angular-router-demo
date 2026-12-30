import { Injector, Service, afterNextRender, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';

@Service()
export class ScrollMemory {
  private readonly injector = inject(Injector);
  private readonly router = inject(Router);
  private readonly positions = new Map<string, number>();
  private goingBack = false;

  constructor() {
    history.scrollRestoration = 'manual';
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.positions.set(this.router.url, scrollY);
        this.goingBack = event.navigationTrigger === 'popstate';
      } else if (event instanceof NavigationEnd) {
        const top = this.goingBack ? (this.positions.get(event.urlAfterRedirects) ?? 0) : 0;
        // Before that, the page is not long enough.
        afterNextRender(() => scrollTo({ top }), { injector: this.injector });
      }
    });
  }
}
