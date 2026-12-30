import type { Routes } from '@angular/router';
import { LazyDemo } from './lazy-demo';

export default [
  {
    path: '',
    component: LazyDemo,
    children: [
      {
        path: 'flora',
        loadComponent: () => import('./flora'),
        data: { preload: true },
      },
      {
        path: 'knots',
        loadComponent: () => import('./knots'),
      },
    ],
  },
] satisfies Routes;
