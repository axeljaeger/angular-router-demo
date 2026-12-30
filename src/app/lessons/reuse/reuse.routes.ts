import type { Routes } from '@angular/router';
import { PackingList } from './packing-list';
import { ReuseDemo } from './reuse-demo';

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
