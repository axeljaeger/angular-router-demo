import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { type ResolveFn, Router, RouterLink, RouterOutlet, type Routes } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { HutService } from '../huts/hut-service';
import { HUTS, type Hut } from '../huts/huts';

@Component({
  selector: 'app-resolve-demo',
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav class="picks">
      @for (hut of huts; track hut.id) {
        <a [routerLink]="hut.id" scroll="manual">{{ hut.name }}</a>
      }
      <a routerLink="avalanche" scroll="manual" i18n="@@resolve.broken">A hut that fails to load</a>
    </nav>
    <router-outlet />
  `,
})
export class ResolveDemo {
  protected readonly huts = HUTS.slice(0, 3);
}

// #region resolver
export const loadHut: ResolveFn<Hut> = (route) => inject(HutService).load(route.params['hutId']);

export const now: ResolveFn<Date> = () => new Date();
// #endregion resolver

// #region component
@Component({
  selector: 'app-resolved-hut',
  imports: [DatePipe, HutFacts],
  template: `
    <app-hut-facts [hut]="hut()" />
    <p>
      <ng-container i18n="@@resolve.loadedAt">Loaded at {{ loadedAt() | date: 'mediumTime' }}</ng-container>
      <button type="button" (click)="reload()" i18n="@@resolve.reload">Load again</button>
    </p>
  `,
})
export class ResolvedHut {
  // Never undefined: the component exists only once the data is there.
  readonly hut = input.required<Hut>();
  readonly loadedAt = input.required<Date>();

  private readonly router = inject(Router);

  protected reload(): void {
    void this.router.navigateByUrl(this.router.url, { onSameUrlNavigation: 'reload', scroll: 'manual' });
  }
}
// #endregion component

@Component({
  selector: 'app-pick-hut',
  template: `<p i18n="@@resolve.pick">Pick a hut. Loading takes 0.7 seconds.</p>`,
})
export class PickHut {}

// #region routes
export default [
  {
    path: '',
    component: ResolveDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickHut },
      {
        path: ':hutId',
        component: ResolvedHut,
        resolve: { hut: loadHut, loadedAt: now },
        runGuardsAndResolvers: 'always',
      },
    ],
  },
] satisfies Routes;
// #endregion routes
