import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet, type Routes } from '@angular/router';
import { RouterTrace } from '../shell/router-trace';

@Component({
  selector: 'app-lazy-demo',
  imports: [RouterLink, RouterOutlet],
  template: `
    <ul class="rows">
      @for (page of pages; track page.path) {
        <li>
          <a [routerLink]="page.path" scroll="manual">{{ page.name }}</a>
          <span [attr.data-testid]="page.path">
            @if (loaded().get(page.path); as load) {
              @if (load.background) {
                <ng-container i18n="@@lazy.background">loaded in the background</ng-container>
              } @else {
                <ng-container i18n="@@lazy.onClick">loaded on click</ng-container>
              }
            } @else {
              <ng-container i18n="@@lazy.notLoaded">not loaded yet</ng-container>
            }
          </span>
        </li>
      }
    </ul>
    <router-outlet />
  `,
})
export class LazyDemo {
  protected readonly loaded = inject(RouterTrace).loaded;
  protected readonly pages = [
    { path: 'flora', name: $localize`:@@lazy.flora:Alpine flowers (preloaded)` },
    { path: 'knots', name: $localize`:@@lazy.knots:Knots (on demand)` },
  ];
}

// #region routes
export default [
  {
    path: '',
    component: LazyDemo,
    children: [
      {
        path: 'flora',
        loadComponent: () => import('./lazy/flora'),
        data: { preload: true },
      },
      {
        path: 'knots',
        loadComponent: () => import('./lazy/knots'),
      },
    ],
  },
] satisfies Routes;
// #endregion routes
