import { Service, signal } from '@angular/core';
import type { NavigationError } from '@angular/router';

export interface Failure {
  url: string;
  message: string;
}

/** Remembers the last failed navigation. The shell shows it. */
@Service()
export class FailedNavigation {
  readonly current = signal<Failure | null>(null);

  report({ url, error }: NavigationError): void {
    this.current.set({ url, message: error instanceof Error ? error.message : String(error) });
  }
}
