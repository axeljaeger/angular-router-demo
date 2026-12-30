import type { Routes } from '@angular/router';
import { findHut } from '../../huts/huts';
import { AllHuts } from './all-huts';
import { coordinates } from './coordinates';
import { HutById } from './hut-by-id';
import { NearestHut } from './nearest-hut';
import { UrlDemo } from './url-demo';

export default [
  {
    path: '',
    component: UrlDemo,
    children: [
      { path: '', pathMatch: 'full', component: AllHuts },
      { matcher: coordinates, component: NearestHut },
      {
        // hut.php?id=silberkar becomes hut/silberkar
        path: 'hut.php',
        redirectTo: ({ queryParams }) => {
          const hut = findHut(queryParams['id']);
          return hut ? `/urls/hut/${hut.id}` : '/urls';
        },
      },
      { path: 'hut/:hutId', component: HutById },
    ],
  },
] satisfies Routes;
