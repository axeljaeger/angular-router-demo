import type { Routes } from '@angular/router';
import { HutGallery } from './hut-gallery';
import { HutLarge } from './hut-large';

export default [
  { path: '', pathMatch: 'full', component: HutGallery, data: { animate: true } },
  { path: ':hutId', component: HutLarge, data: { animate: true } },
] satisfies Routes;
