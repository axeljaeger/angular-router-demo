import type { Routes } from '@angular/router';
import { HutPage } from './hut-page';

export default [
  { path: '', pathMatch: 'full', redirectTo: 'nebelstein' },
  { path: ':hutId', component: HutPage },
] satisfies Routes;
