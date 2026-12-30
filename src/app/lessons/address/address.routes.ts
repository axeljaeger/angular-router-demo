import { inject } from '@angular/core';
import { type CanActivateFn, RedirectCommand, Router, type Routes } from '@angular/router';
import { ClosedPage } from './closed-page';
import { HutGallery } from './hut-gallery';
import { HutPreview } from './hut-preview';
import { HutStory } from './hut-story';

/** Shows the page "closed", but keeps the requested address. */
const closedInWinter: CanActivateFn = (_route, state) =>
  new RedirectCommand(inject(Router).parseUrl('/address/closed'), { browserUrl: state.url });

export default [
  {
    path: '',
    component: HutGallery,
    children: [{ path: 'preview/:hutId', component: HutPreview }],
  },
  { path: 'hut/:hutId', component: HutStory },
  { path: 'summit', canActivate: [closedInWinter], children: [] },
  { path: 'closed', component: ClosedPage },
] satisfies Routes;
