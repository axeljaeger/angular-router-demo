import { type ErrorHandler, Injector, Service, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

/** Provided as ErrorHandler for the whole app. */
@Service()
export class CrashHandler implements ErrorHandler {
  readonly last = signal<unknown>(null);
  private readonly injector = inject(Injector);

  handleError(error: unknown): void {
    console.error(error);
    this.last.set(error);
    // Injecting the router up front would be a circular dependency.
    const router = this.injector.get(Router);
    void router.navigateByUrl('/crashed', { skipLocationChange: true });
  }
}
