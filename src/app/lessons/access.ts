import { Component, Service, inject, input, signal } from '@angular/core';
import {
  type CanActivateFn,
  type CanMatchFn,
  RedirectCommand,
  Router,
  RouterLink,
  RouterOutlet,
  type Routes,
} from '@angular/router';

@Service()
export class Session {
  readonly role = signal<'visitor' | 'warden'>('visitor');
}

// #region guards
/** Sends visitors to the login and remembers where they wanted to go. */
export const signedIn: CanActivateFn = (_route, state) => {
  if (inject(Session).role() === 'warden') return true;
  const login = inject(Router).createUrlTree(['/access/login'], { queryParams: { returnTo: state.url } });
  return new RedirectCommand(login, { replaceUrl: true });
};

/** Decides which of two routes with the same path is used. */
export const isWarden: CanMatchFn = () => inject(Session).role() === 'warden';
// #endregion guards

@Component({
  selector: 'app-access-demo',
  imports: [RouterLink, RouterOutlet],
  template: `
    <p>
      @if (session.role() === 'warden') {
        <ng-container i18n="@@access.warden">You are signed in as warden.</ng-container>
        <button type="button" (click)="signOut()" i18n="@@access.signOut">Sign out</button>
      } @else {
        <ng-container i18n="@@access.visitor">You are a visitor.</ng-container>
      }
    </p>
    <nav class="picks">
      <a routerLink="cash-book" scroll="manual" i18n="@@access.cashBook">Cash book (wardens only)</a>
      <a routerLink="desk" scroll="manual" i18n="@@access.desk">Front desk (everyone)</a>
    </nav>
    <router-outlet />
  `,
})
export class AccessDemo {
  protected readonly session = inject(Session);
  private readonly router = inject(Router);

  // #region sign-out
  protected signOut(): void {
    this.session.role.set('visitor');
    // Same URL, but the guards decide again.
    void this.router.navigateByUrl(this.router.url, { onSameUrlNavigation: 'reload', scroll: 'manual' });
  }
  // #endregion sign-out
}

@Component({
  selector: 'app-login',
  template: `
    <h4 i18n="@@access.login">Please sign in first</h4>
    <button type="button" class="primary" (click)="signIn()" i18n="@@access.signIn">Sign in as warden</button>
  `,
})
export class Login {
  readonly returnTo = input<string>();
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected signIn(): void {
    this.session.role.set('warden');
    void this.router.navigateByUrl(this.returnTo() ?? '/access', { replaceUrl: true, scroll: 'manual' });
  }
}

@Component({
  selector: 'app-cash-book',
  template: `<h4 i18n="@@access.cashBookTitle">Cash book</h4><p i18n="@@access.cashBookText">412.50 taken today, mostly for apple strudel.</p>`,
})
export class CashBook {}

@Component({
  selector: 'app-warden-desk',
  template: `<h4 i18n="@@access.wardenDesk">Front desk, warden view</h4><p i18n="@@access.wardenDeskText">7 arrivals tonight. Room 3 needs a new lamp.</p>`,
})
export class WardenDesk {}

@Component({
  selector: 'app-visitor-desk',
  template: `<h4 i18n="@@access.visitorDesk">Front desk, visitor view</h4><p i18n="@@access.visitorDeskText">Ring the bell. Somebody will be with you after the soup.</p>`,
})
export class VisitorDesk {}

// #region routes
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
// #endregion routes
