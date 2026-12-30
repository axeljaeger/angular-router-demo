import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class AnimatedNavigation {
  private readonly router = inject(Router);

  go(url: string, direction?: 'next' | 'previous'): void {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !document.startViewTransition) {
      void this.router.navigateByUrl(url);
      return;
    }
    // The page is frozen until guards, code and data have loaded.
    document.startViewTransition({
      update: async () => void (await this.router.navigateByUrl(url)),
      types: direction ? [direction] : [],
    });
  }
}
