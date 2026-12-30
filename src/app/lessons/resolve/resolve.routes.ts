import type { Routes } from '@angular/router';
import { PickHut } from './pick-hut';
import { ResolveDemo } from './resolve-demo';
import { ResolvedHut } from './resolved-hut';
import { loadHut, now } from './resolvers';

export default [
  {
    path: '',
    component: ResolveDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickHut },
      {
        path: ':hutId',
        component: ResolvedHut,
        resolve: { hut: loadHut, loadedAt: now },
        runGuardsAndResolvers: 'always',
      },
    ],
  },
] satisfies Routes;
