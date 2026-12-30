import { inject } from '@angular/core';
import { type CanActivateFn, type CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { Session } from './session';

/** Sends visitors to the login and remembers where they wanted to go. */
export const signedIn: CanActivateFn = (_route, state) => {
  if (inject(Session).role() === 'warden') return true;
  const login = inject(Router).createUrlTree(['/access/login'], { queryParams: { returnTo: state.url } });
  return new RedirectCommand(login, { replaceUrl: true });
};

/** Decides which of two routes with the same path is used. */
export const isWarden: CanMatchFn = () => inject(Session).role() === 'warden';
