import { inject } from '@angular/core';
import { type ActivatedRouteSnapshot, Router, type ViewTransitionInfo } from '@angular/router';

// #region prepare-transition
/** Animates only between routes marked with data.animate. */
export function prepareTransition({ transition, from, to }: ViewTransitionInfo): void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !animates(from) || !animates(to)) {
    transition.skipTransition();
    return;
  }
  // [info] on the link says where the navigation is heading.
  // CSS picks it up with :active-view-transition-type(next).
  const info = inject(Router).currentNavigation()?.extras.info;
  if (info === 'next' || info === 'previous') transition.types?.add(info);
}
// #endregion prepare-transition

function animates(route: ActivatedRouteSnapshot): boolean {
  let deepest = route;
  while (deepest.firstChild) deepest = deepest.firstChild;
  return deepest.data['animate'] === true;
}
