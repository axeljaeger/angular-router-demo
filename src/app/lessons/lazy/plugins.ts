import { Service, inject, signal } from '@angular/core';
import { type Route, Router } from '@angular/router';
import { lazyRoutes } from './lazy.routes';

/** Adds pages that nobody knew about when the app was built. */
@Service()
export class Plugins {
  readonly installed = signal<Route[]>([]);
  private readonly router = inject(Router);

  install(page: Route): void {
    this.installed.update((pages) => [...pages, page]);
    const children = lazyRoutes(this.installed());
    this.router.resetConfig(
      this.router.config.map((route) =>
        route.path === 'lazy' ? { ...route, loadChildren: undefined, children } : route,
      ),
    );
  }
}
