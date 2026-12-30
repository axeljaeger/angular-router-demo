import type { Routes } from '@angular/router';
import { loadHut } from '../resolve/resolvers';
import { PickVisit } from './pick-visit';
import { ProgressDemo } from './progress-demo';
import { VisitedHut } from './visited-hut';

export default [
  {
    path: '',
    component: ProgressDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickVisit },
      {
        path: ':hutId',
        component: VisitedHut,
        resolve: { hut: loadHut },
      },
    ],
  },
] satisfies Routes;
