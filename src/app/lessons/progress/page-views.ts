import { Service, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';

/** Counts every page that was really reached. Starts together with the app. */
@Service()
export class PageViews {
  readonly counts = signal<Record<string, number>>({});

  constructor() {
    inject(Router)
      .events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        // Cancelled and failed navigations end with other events.
        if (event instanceof NavigationEnd) this.count(event.urlAfterRedirects);
      });
  }

  private count(url: string): void {
    this.counts.update((counts) => ({ ...counts, [url]: (counts[url] ?? 0) + 1 }));
  }
}
