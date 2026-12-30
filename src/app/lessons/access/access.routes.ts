import type { Routes } from '@angular/router';
import { AccessDemo } from './access-demo';
import { CashBook } from './cash-book';
import { isWarden, signedIn } from './guards';
import { Login } from './login';
import { VisitorDesk } from './visitor-desk';
import { WardenDesk } from './warden-desk';

export default [
  {
    path: '',
    component: AccessDemo,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'desk' },
      { path: 'login', component: Login },
      { path: 'cash-book', component: CashBook, canActivate: [signedIn] },
      { path: 'desk', component: WardenDesk, canMatch: [isWarden] },
      { path: 'desk', component: VisitorDesk },
    ],
  },
] satisfies Routes;
