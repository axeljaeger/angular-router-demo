import { DecimalPipe } from '@angular/common';
import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { findHut, nearestHut } from '../../app/huts/huts';

@Component({
  selector: 'app-catch-all-page',
  imports: [DecimalPipe, HutFacts],
  templateUrl: './catch-all-page.html',
})
export class CatchAllPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly url = toSignal(this.route.url, { requireSync: true });
  private readonly query = toSignal(this.route.queryParams, { requireSync: true });

  protected readonly position = computed(() => {
    const match = this.url()[0]?.path.match(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/);
    return match ? { lat: Number(match[1]), lng: Number(match[2]) } : null;
  });

  protected readonly hut = computed(() => {
    const position = this.position();
    if (position) return nearestHut(position.lat, position.lng);
    const [first, second] = this.url();
    return first?.path === 'hut' ? findHut(second?.path) : undefined;
  });

  constructor() {
    // hut.php?id=silberkar becomes hut/silberkar
    effect(() => {
      if (this.url()[0]?.path !== 'hut.php') return;
      const hut = findHut(this.query()['id']);
      void this.router.navigateByUrl(hut ? `/urls/hut/${hut.id}` : '/urls', { replaceUrl: true });
    });
  }
}
