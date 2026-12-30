import { Service, computed, signal } from '@angular/core';

@Service()
export class Activity {
  private readonly running = signal(0);
  readonly busy = computed(() => this.running() > 0);
  readonly counts = signal<Record<string, number>>({});

  /** Every page has to load its data through this method. */
  async track<T>(work: Promise<T>): Promise<T> {
    this.running.update((running) => running + 1);
    try {
      return await work;
    } finally {
      this.running.update((running) => running - 1);
    }
  }

  /** Every page has to report itself. */
  count(url: string): void {
    this.counts.update((counts) => ({ ...counts, [url]: (counts[url] ?? 0) + 1 }));
  }
}
