import { DecimalPipe } from '@angular/common';
import { Component, computed, input, numberAttribute } from '@angular/core';
import { RouterLink, RouterOutlet, type Routes, UrlSegment, type UrlMatcher } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { findHut, nearestHut } from '../huts/huts';

@Component({
  selector: 'app-url-demo',
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav class="picks">
      <a routerLink="47.3,11.1" scroll="manual" i18n="@@urls.coordinates">Coordinates</a>
      <a routerLink="hut.php" [queryParams]="{ id: 'silberkar' }" scroll="manual" i18n="@@urls.legacy">Link from the old website</a>
      <a routerLink="hut.php" [queryParams]="{ id: 'gone' }" scroll="manual" i18n="@@urls.legacyGone">Old link to a closed hut</a>
    </nav>
    <router-outlet />
  `,
})
export class UrlDemo {}

@Component({
  selector: 'app-nearest-hut',
  imports: [DecimalPipe, HutFacts],
  template: `
    <p i18n="@@urls.nearest">Closest to {{ lat() | number: '1.1-4' }} / {{ lng() | number: '1.1-4' }}:</p>
    <app-hut-facts [hut]="hut()" />
  `,
})
export class NearestHut {
  readonly lat = input.required({ transform: numberAttribute });
  readonly lng = input.required({ transform: numberAttribute });
  protected readonly hut = computed(() => nearestHut(this.lat(), this.lng()));
}

@Component({
  selector: 'app-hut-by-id',
  imports: [HutFacts],
  template: `
    @if (hut(); as hut) {
      <app-hut-facts [hut]="hut" />
    }
  `,
})
export class HutById {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}

@Component({
  selector: 'app-all-huts',
  template: `<p i18n="@@urls.pick">Pick a link and watch the address.</p>`,
})
export class AllHuts {}

// #region matcher
/** Matches "47.3,11.1" and passes both numbers on as params. */
export const coordinates: UrlMatcher = ([segment]) => {
  const match = segment?.path.match(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/);
  if (!segment || !match) return null;
  const [, lat = '', lng = ''] = match;
  return {
    consumed: [segment],
    posParams: { lat: new UrlSegment(lat, {}), lng: new UrlSegment(lng, {}) },
  };
};
// #endregion matcher

// #region routes
export default [
  {
    path: '',
    component: UrlDemo,
    children: [
      { path: '', pathMatch: 'full', component: AllHuts },
      { matcher: coordinates, component: NearestHut },
      {
        // hut.php?id=silberkar becomes hut/silberkar
        path: 'hut.php',
        redirectTo: ({ queryParams }) => {
          const hut = findHut(queryParams['id']);
          return hut ? `/urls/hut/${hut.id}` : '/urls';
        },
      },
      { path: 'hut/:hutId', component: HutById },
    ],
  },
] satisfies Routes;
// #endregion routes
