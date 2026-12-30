import type { CanMatchFn, ResolveFn, Routes } from '@angular/router';
import { type Hut, findHut } from '../../huts/huts';
import { ErrorsDemo } from './errors-demo';
import { KnownHut } from './known-hut';
import { Lift } from './lift';
import { LiftError } from './lift-error';
import { PickPage } from './pick-page';
import { UnknownHut } from './unknown-hut';

const hutExists: CanMatchFn = (_route, segments) => findHut(segments[1]?.path) !== undefined;
const hutById: ResolveFn<Hut> = ({ params }) => findHut(params['hutId'])!;

export default [
  {
    path: '',
    component: ErrorsDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickPage },
      {
        path: 'hut/:hutId',
        component: KnownHut,
        canMatch: [hutExists],
        resolve: { hut: hutById },
      },
      { path: 'lift', component: Lift, errorComponent: LiftError },
      { path: 'lift-default', component: Lift },
      { path: '**', component: UnknownHut },
    ],
  },
] satisfies Routes;
