import type { Routes } from '@angular/router';
import { PickRoom } from './pick-room';
import { Reserved } from './reserved';

export default [
  { path: '', pathMatch: 'full', component: PickRoom },
  { path: 'reserved', component: Reserved },
] satisfies Routes;
