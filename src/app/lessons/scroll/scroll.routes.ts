import type { Routes } from '@angular/router';
import { LongRoute } from './long-route';
import { Rest } from './rest';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'route' },
  { path: 'route', component: LongRoute },
  { path: 'rest', component: Rest },
] satisfies Routes;
