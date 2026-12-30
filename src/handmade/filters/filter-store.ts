import { Service, effect, signal } from '@angular/core';

const KEY = 'hut-filter';

@Service()
export class FilterStore {
  readonly q = signal('');
  readonly sort = signal<'name' | 'altitude'>('name');

  constructor() {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    this.q.set(saved.q ?? '');
    this.sort.set(saved.sort ?? 'name');

    effect(() => {
      const filter = { q: this.q(), sort: this.sort() };
      localStorage.setItem(KEY, JSON.stringify(filter));
    });
  }

  reset(): void {
    this.q.set('');
    this.sort.set('name');
  }
}
