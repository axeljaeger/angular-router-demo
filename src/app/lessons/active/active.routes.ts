import type { Routes } from '@angular/router';
import { ActiveDemo } from './active-demo';
import { ActivePage } from './active-page';

export default [
  {
    path: '',
    component: ActiveDemo,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'huts' },
      { path: 'huts', component: ActivePage },
      { path: 'huts/:hutId', component: ActivePage },
      { path: 'huts-for-sale', component: ActivePage },
    ],
  },
] satisfies Routes;
