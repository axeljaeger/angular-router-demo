import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, type Routes } from '@angular/router';

@Component({
  selector: 'app-reuse-demo',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="tabs">
      <a routerLink="kept" routerLinkActive="active" ariaCurrentWhenActive="page" scroll="manual" i18n="@@reuse.kept">Packing list, kept</a>
      <a routerLink="fresh" routerLinkActive="active" ariaCurrentWhenActive="page" scroll="manual" i18n="@@reuse.fresh">Packing list, always new</a>
    </nav>
    <router-outlet />
  `,
})
export class ReuseDemo {}

@Component({
  selector: 'app-packing-list',
  template: `
    <label class="field">
      <span i18n="@@reuse.label">What are you taking along?</span>
      <textarea rows="4"></textarea>
    </label>
  `,
})
export class PackingList {}

// #region routes
export default [
  {
    path: '',
    component: ReuseDemo,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'kept' },
      { path: 'kept', component: PackingList, data: { keepAlive: true } },
      { path: 'fresh', component: PackingList },
    ],
  },
] satisfies Routes;
// #endregion routes
