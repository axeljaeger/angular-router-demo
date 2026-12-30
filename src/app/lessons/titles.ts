import { Component, computed, inject } from '@angular/core';
import { type ActivatedRouteSnapshot, Router, RouterLink, RouterOutlet, type Routes, type ResolveFn } from '@angular/router';
import { HUTS, findHut } from '../huts/huts';

// #region breadcrumbs
@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  template: `
    <nav class="breadcrumbs" aria-label="Breadcrumbs" i18n-aria-label="@@titles.breadcrumbs">
      @for (crumb of crumbs(); track crumb.url) {
        <a [routerLink]="crumb.url" scroll="manual">{{ crumb.title }}</a>
      }
    </nav>
  `,
})
export class Breadcrumbs {
  private readonly router = inject(Router);

  protected readonly crumbs = computed(() => {
    this.router.lastSuccessfulNavigation();
    const crumbs: { title: string; url: string }[] = [];
    let route: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    for (let url = ''; route; route = route.firstChild) {
      url += route.url.map((segment) => `/${segment.path}`).join('');
      // Only routes that define a title. Children inherit the others.
      if (route.routeConfig?.title && route.title) crumbs.push({ title: route.title, url });
    }
    return crumbs;
  });
}
// #endregion breadcrumbs

@Component({
  selector: 'app-titles-demo',
  imports: [Breadcrumbs, RouterLink, RouterOutlet],
  template: `
    <app-breadcrumbs />
    <nav class="picks">
      @for (hut of huts; track hut.id) {
        <a [routerLink]="['hut', hut.id]" scroll="manual">{{ hut.name }}</a>
      }
      <a routerLink="hut/silberkar/arrival" scroll="manual" i18n="@@titles.arrivalLink">Getting to Silberkar</a>
    </nav>
    <router-outlet />
  `,
})
export class TitlesDemo {
  protected readonly huts = HUTS.slice(0, 3);
}

@Component({
  selector: 'app-title-hint',
  template: `<p i18n="@@titles.hint">The title sits in the frame above, next to the address, and in the tab of your browser.</p>`,
})
export class TitleHint {}

// #region routes
const hutName: ResolveFn<string> = ({ params }) => findHut(params['hutId'])?.name ?? params['hutId'];

export default [
  {
    path: '',
    component: TitlesDemo,
    children: [
      { path: '', pathMatch: 'full', component: TitleHint },
      {
        path: 'hut/:hutId',
        title: hutName,
        children: [
          { path: '', component: TitleHint },
          { path: 'arrival', title: $localize`:@@titles.arrival:Arrival`, component: TitleHint },
        ],
      },
    ],
  },
] satisfies Routes;
// #endregion routes
