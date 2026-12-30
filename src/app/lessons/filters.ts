import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, type Routes } from '@angular/router';
import { HUTS } from '../huts/huts';

// #region component
@Component({
  selector: 'app-hut-search',
  imports: [DecimalPipe, RouterLink],
  template: `
    <label class="field">
      <span i18n="@@filters.search">Hut name contains</span>
      <input type="search" [value]="draft()" (input)="search(box.value)" #box />
    </label>
    <nav class="picks">
      <a [routerLink]="[]" [queryParams]="{ sort: 'name' }" queryParamsHandling="merge" scroll="manual" i18n="@@filters.byName">By name</a>
      <a [routerLink]="[]" [queryParams]="{ sort: 'altitude' }" queryParamsHandling="merge" scroll="manual" i18n="@@filters.byAltitude">Highest first</a>
      <a [routerLink]="[]" scroll="manual" i18n="@@filters.reset">Reset</a>
    </nav>
    <ul class="rows">
      @for (hut of huts(); track hut.id) {
        <li>{{ hut.name }} <span>{{ hut.altitude | number }} m</span></li>
      } @empty {
        <li i18n="@@filters.none">No hut matches. Shorten the name.</li>
      }
    </ul>
  `,
})
export class HutSearch {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // The URL is the only place where the filter is stored.
  readonly q = input('', { transform: (value?: string) => value ?? '' });
  readonly sort = input<string>();

  // Follows the URL, but never overwrites what was just typed.
  protected readonly draft = linkedSignal(() => this.q());

  protected readonly huts = computed(() =>
    HUTS.filter((hut) => hut.name.toLowerCase().includes(this.q().toLowerCase())).sort((a, b) =>
      this.sort() === 'altitude' ? b.altitude - a.altitude : a.name.localeCompare(b.name),
    ),
  );

  protected search(q: string): void {
    this.draft.set(q);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: q || null }, // null removes the parameter
      queryParamsHandling: 'merge', // keeps ?sort
      replaceUrl: true, // no history entry per key stroke
      scroll: 'manual',
    });
  }
}
// #endregion component

export default [{ path: '', component: HutSearch }] satisfies Routes;
