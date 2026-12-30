import type { LoadChildren, Route, Routes } from '@angular/router';
import { LESSONS, type LessonId } from './lessons/lessons';
import { Home } from './shell/home';
import { LessonPage } from './shell/lesson-page';
import { NotFound } from './shell/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  chapter('inputs', () => import('./lessons/inputs/inputs.routes')),
  chapter('filters', () => import('./lessons/filters/filters.routes')),
  chapter('lists', () => import('./lessons/lists/lists.routes')),
  chapter('matrix', () => import('./lessons/matrix/matrix.routes')),
  chapter('format', () => import('./lessons/format/format.routes')),
  chapter('tabs', () => import('./lessons/tabs/tabs.routes')),
  chapter('panel', () => import('./lessons/panel/panel.routes')),
  chapter('urls', () => import('./lessons/urls/urls.routes')),
  chapter('address', () => import('./lessons/address/address.routes')),
  chapter('access', () => import('./lessons/access/access.routes')),
  chapter('unsaved', () => import('./lessons/unsaved/unsaved.routes')),
  chapter('state', () => import('./lessons/state/state.routes')),
  chapter('resolve', () => import('./lessons/resolve/resolve.routes')),
  chapter('resources', () => import('./lessons/resources/resources.routes')),
  chapter('errors', () => import('./lessons/errors/errors.routes')),
  chapter('lazy', () => import('./lessons/lazy/lazy.routes')),
  chapter('scope', () => import('./lessons/scope/scope.routes')),
  chapter('reuse', () => import('./lessons/reuse/reuse.routes')),
  chapter('active', () => import('./lessons/active/active.routes')),
  chapter('progress', () => import('./lessons/progress/progress.routes')),
  chapter('transitions', () => import('./lessons/transitions/transitions.routes')),
  chapter('scroll', () => import('./lessons/scroll/scroll.routes')),
  chapter('titles', () => import('./lessons/titles/titles.routes')),
  chapter('testing'),
  { path: '**', title: $localize`:@@notFound.title:No path leads here`, component: NotFound },
];

/** Each chapter is a page with its own child routes: the demo in the frame. */
function chapter(id: LessonId, loadChildren?: LoadChildren): Route {
  const lesson = LESSONS.find((candidate) => candidate.id === id)!;
  return { path: id, title: lesson.title, component: LessonPage, data: { lesson }, loadChildren };
}
