import type { RunGuardsAndResolvers, Routes } from '@angular/router';
import { PickHut } from './pick-hut';
import { ResolveDemo } from './resolve-demo';
import { ResolvedHut } from './resolved-hut';
import { loadHut, now } from './resolvers';

/** Another unit needs no new data, everything else does. */
const unlessOnlyUnit: RunGuardsAndResolvers = (from, to) =>
  from.params['hutId'] !== to.params['hutId'] ||
  from.queryParams['unit'] === to.queryParams['unit'];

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
        runGuardsAndResolvers: unlessOnlyUnit,
      },
    ],
  },
] satisfies Routes;
