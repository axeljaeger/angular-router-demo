import type { Routes } from '@angular/router';
import { HutAside } from './hut-aside';
import { PanelLayout } from './panel-layout';
import { PanelList } from './panel-list';
import { PanelProfiles } from './panel-profiles';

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
