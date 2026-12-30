import type { Routes } from '@angular/router';
import { HutDetails } from './hut-details';
import { HutTable } from './hut-table';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'huts' },
  {
    path: 'huts',
    children: [
      { path: '', component: HutTable },
      { path: ':hutId', component: HutDetails },
    ],
  },
] satisfies Routes;
