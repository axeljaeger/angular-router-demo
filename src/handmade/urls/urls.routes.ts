import type { Routes } from '@angular/router';
import { CatchAllPage } from './catch-all-page';

export default [
  // Everything that fits nowhere else ends up here.
  { path: '**', component: CatchAllPage },
] satisfies Routes;
