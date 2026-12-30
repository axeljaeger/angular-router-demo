import { DecimalPipe } from '@angular/common';
import { Component, type Signal, inject } from '@angular/core';
import { ROUTER_OUTLET_DATA, RouterLink, RouterLinkActive, RouterOutlet, type Routes } from '@angular/router';
import { HutProfile } from '../huts/hut-profile';
import { HUTS, type Hut } from '../huts/huts';

// #region tabs
@Component({
  selector: 'app-hut-tabs',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <h4>{{ hut.name }}</h4>
    <nav class="tabs">
      <a routerLink="way" routerLinkActive="active" ariaCurrentWhenActive="page" scroll="manual" i18n="@@tabs.way">Way up</a>
      <a routerLink="beds" routerLinkActive="active" ariaCurrentWhenActive="page" scroll="manual" i18n="@@tabs.beds">Beds</a>
      <a routerLink="kitchen" routerLinkActive="active" ariaCurrentWhenActive="page" scroll="manual" i18n="@@tabs.kitchen">Kitchen</a>
    </nav>
    <router-outlet [routerOutletData]="hut" />
  `,
})
export class HutTabs {
  protected readonly hut = HUTS[1]!;
}
// #endregion tabs

// #region tab
@Component({
  selector: 'app-way-tab',
  imports: [DecimalPipe, HutProfile],
  template: `
    <app-hut-profile [hut]="hut()" />
    <p i18n="@@tabs.wayText">{{ hut().ascent | number }} hours from the valley.</p>
  `,
})
export class WayTab {
  // What the parent put on its <router-outlet>.
  protected readonly hut = inject(ROUTER_OUTLET_DATA) as Signal<Hut>;
}
// #endregion tab

@Component({
  selector: 'app-beds-tab',
  template: `<p i18n="@@tabs.bedsText">{{ hut().beds }} beds in shared rooms. Bring a sleeping bag liner.</p>`,
})
export class BedsTab {
  protected readonly hut = inject(ROUTER_OUTLET_DATA) as Signal<Hut>;
}

@Component({
  selector: 'app-kitchen-tab',
  template: `<p i18n="@@tabs.kitchenText">Warm food until 7 pm. Tea is free for everyone who walked up.</p>`,
})
export class KitchenTab {}

// #region routes
export default [
  {
    path: '',
    component: HutTabs,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'way' },
      { path: 'way', component: WayTab },
      { path: 'beds', component: BedsTab },
      { path: 'kitchen', component: KitchenTab },
    ],
  },
] satisfies Routes;
// #endregion routes
