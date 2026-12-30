import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-hut-search',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './hut-search.html',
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
