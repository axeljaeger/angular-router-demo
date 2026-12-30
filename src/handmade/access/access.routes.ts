import type { Routes } from '@angular/router';
import { AccessDemo } from '../../app/lessons/access/access-demo';
import { CashBook } from './cash-book';
import { FrontDesk } from './front-desk';
import { Login } from './login';

export default [
  {
    path: '',
    component: AccessDemo,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'desk' },
      { path: 'login', component: Login },
      { path: 'cash-book', component: CashBook },
      { path: 'desk', component: FrontDesk },
    ],
  },
] satisfies Routes;
