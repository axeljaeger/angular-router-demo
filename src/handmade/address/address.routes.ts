import { inject } from '@angular/core';
import { type CanActivateFn, Router, type Routes } from '@angular/router';
import { ClosedPage } from '../../app/lessons/address/closed-page';
import { HutPreview } from '../../app/lessons/address/hut-preview';
import { HutStory } from '../../app/lessons/address/hut-story';
import { HutGallery } from './hut-gallery';
import { MaskedNavigation } from './masked-navigation';

const closedInWinter: CanActivateFn = (_route, state) => {
  void inject(MaskedNavigation).go('/address/closed', state.url);
  return false;
};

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
