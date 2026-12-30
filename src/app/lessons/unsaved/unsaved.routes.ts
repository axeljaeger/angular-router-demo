import type { CanDeactivateFn, Routes } from '@angular/router';
import { GuestBookEntry } from './guest-book-entry';
import { ViewPoint } from './view-point';

const askBeforeLeaving: CanDeactivateFn<GuestBookEntry> = (entry) => entry.mayLeave();

export default [
  { path: '', pathMatch: 'full', redirectTo: 'entry' },
  { path: 'entry', component: GuestBookEntry, canDeactivate: [askBeforeLeaving] },
  { path: 'view', component: ViewPoint },
] satisfies Routes;
