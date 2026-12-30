import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, type Routes } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { HutProfile } from '../huts/hut-profile';
import { HUTS, findHut } from '../huts/huts';

// #region layout
@Component({
  selector: 'app-panel-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="tabs">
      <a [routerLink]="[{ outlets: { primary: 'list' } }]" routerLinkActive="active" scroll="manual" i18n="@@panel.list">List</a>
      <a [routerLink]="[{ outlets: { primary: 'profiles' } }]" routerLinkActive="active" scroll="manual" i18n="@@panel.profiles">Profiles</a>
    </nav>
    <div class="split">
      <div><router-outlet /></div>
      <aside><router-outlet name="aside" /></aside>
    </div>
  `,
})
export class PanelLayout {}
// #endregion layout

@Component({
  selector: 'app-panel-list',
  imports: [DecimalPipe, RouterLink],
  template: `
    <ul class="rows">
      @for (hut of huts; track hut.id) {
        <li>
          <a [routerLink]="['/panel/huts', { outlets: { aside: ['hut', hut.id] } }]" scroll="manual">{{ hut.name }}</a>
          <span>{{ hut.altitude | number }} m</span>
        </li>
      }
    </ul>
  `,
})
export class PanelList {
  protected readonly huts = HUTS;
}

@Component({
  selector: 'app-panel-profiles',
  imports: [HutProfile, RouterLink],
  template: `
    <ul class="profiles">
      @for (hut of huts; track hut.id) {
        <li>
          <a [routerLink]="['/panel/huts', { outlets: { aside: ['hut', hut.id] } }]" scroll="manual">{{ hut.name }}<app-hut-profile [hut]="hut" /></a>
        </li>
      }
    </ul>
  `,
})
export class PanelProfiles {
  protected readonly huts = HUTS;
}

// #region aside
@Component({
  selector: 'app-hut-aside',
  imports: [HutFacts, RouterLink],
  template: `
    @if (hut(); as hut) {
      <app-hut-facts [hut]="hut" />
      <a class="button" [routerLink]="['/panel/huts', { outlets: { aside: null } }]" scroll="manual" i18n="@@panel.close">Close panel</a>
    }
  `,
})
export class HutAside {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
// #endregion aside

// #region routes
export default [
  { path: '', pathMatch: 'full', redirectTo: 'huts' },
  {
    path: 'huts',
    component: PanelLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'list' },
      { path: 'list', component: PanelList },
      { path: 'profiles', component: PanelProfiles },
      { path: 'hut/:hutId', component: HutAside, outlet: 'aside' },
    ],
  },
] satisfies Routes;
// #endregion routes
