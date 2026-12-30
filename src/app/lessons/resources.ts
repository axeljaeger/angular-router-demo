import { DatePipe } from '@angular/common';
import { Component, type Resource, inject, input, resource } from '@angular/core';
import { RouterLink, RouterOutlet, type Routes, nonBlocking } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { HutService, type Weather } from '../huts/hut-service';
import { HUTS, type Hut } from '../huts/huts';

@Component({
  selector: 'app-resources-demo',
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav class="picks">
      @for (hut of huts; track hut.id) {
        <a [routerLink]="hut.id" scroll="manual">{{ hut.name }}</a>
      }
    </nav>
    <router-outlet />
  `,
})
export class ResourcesDemo {
  protected readonly huts = HUTS.slice(0, 3);
}

// #region component
@Component({
  selector: 'app-hut-weather',
  imports: [DatePipe, HutFacts],
  template: `
    <app-hut-facts [hut]="hut()" />
    <p data-testid="weather">
      @if (weather().isLoading()) {
        <ng-container i18n="@@resources.loading">Asking the weather station …</ng-container>
      } @else if (weather().hasValue()) {
        <ng-container i18n="@@resources.weather">{{ weather().value().celsius }} °C, wind {{ weather().value().wind }} km/h, measured at {{ weather().value().measuredAt | date: 'mediumTime' }}</ng-container>
      }
    </p>
    <button type="button" (click)="weather().reload()" i18n="@@resources.reload">Measure again</button>
  `,
})
export class HutWeather {
  // Blocking: the plain value.
  readonly hut = input.required<Hut>();
  // Non-blocking: the resource itself, with loading and error state.
  readonly weather = input.required<Resource<Weather> & { reload(): boolean }>();
}
// #endregion component

@Component({
  selector: 'app-pick-hut-weather',
  template: `<p i18n="@@resources.pick">Pick a hut. The hut takes 0.7 seconds, the weather 1.6 seconds.</p>`,
})
export class PickHutWeather {}

// #region routes
export default [
  {
    path: '',
    component: ResourcesDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickHutWeather },
      {
        path: ':hutId',
        component: HutWeather,
        resources: ({ params }) => {
          const service = inject(HutService);
          const id = () => params()['hutId'] as string;
          return {
            hut: resource({ params: id, loader: ({ params: hutId }) => service.load(hutId) }),
            weather: nonBlocking(resource({ params: id, loader: ({ params: hutId }) => service.weather(hutId) })),
          };
        },
      },
    ],
  },
] satisfies Routes;
// #endregion routes
