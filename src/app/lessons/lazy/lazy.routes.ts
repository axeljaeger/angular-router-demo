import type { Routes } from '@angular/router';
import { LazyDemo } from './lazy-demo';

const pages: Routes = [
  {
    path: 'flora',
    loadComponent: () => import('./flora'),
    data: { preload: true },
  },
  {
    path: 'knots',
    loadComponent: () => import('./knots'),
  },
];

export function lazyRoutes(plugins: Routes): Routes {
  return [{ path: '', component: LazyDemo, children: [...pages, ...plugins] }];
}

export default lazyRoutes([]);
