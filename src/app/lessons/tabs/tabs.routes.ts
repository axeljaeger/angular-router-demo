import type { Routes } from '@angular/router';
import { BedsTab } from './beds-tab';
import { HutTabs } from './hut-tabs';
import { KitchenTab } from './kitchen-tab';
import { WayTab } from './way-tab';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'karwinkel' },
  {
    path: ':hutId',
    component: HutTabs,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'way' },
      { path: 'way', component: WayTab },
      { path: 'beds', component: BedsTab },
      { path: 'kitchen', component: KitchenTab },
    ],
  },
] satisfies Routes;
