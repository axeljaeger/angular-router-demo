import type { LoadChildren, Route, Routes } from '@angular/router';
import { LESSONS, type LessonId } from './lessons/lessons';
import { Home } from './shell/home';
import { LessonPage } from './shell/lesson-page';
import { NotFound } from './shell/not-found';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  chapter('inputs', () => import('./lessons/inputs')),
  chapter('filters', () => import('./lessons/filters')),
  chapter('tabs', () => import('./lessons/tabs')),
  chapter('panel', () => import('./lessons/panel')),
  chapter('urls', () => import('./lessons/urls')),
  chapter('access', () => import('./lessons/access')),
  chapter('unsaved', () => import('./lessons/unsaved')),
  chapter('resolve', () => import('./lessons/resolve')),
  chapter('resources', () => import('./lessons/resources')),
  chapter('errors', () => import('./lessons/errors')),
  chapter('lazy', () => import('./lessons/lazy')),
  chapter('scope', () => import('./lessons/scope')),
  chapter('reuse', () => import('./lessons/reuse')),
  chapter('transitions', () => import('./lessons/transitions')),
  chapter('scroll', () => import('./lessons/scroll')),
  chapter('titles', () => import('./lessons/titles')),
  chapter('testing'),
  { path: '**', title: $localize`:@@notFound.title:No path leads here`, component: NotFound },
];

/** Each chapter is a page with its own child routes: the demo in the frame. */
function chapter(id: LessonId, loadChildren?: LoadChildren): Route {
  const lesson = LESSONS.find((candidate) => candidate.id === id)!;
  return { path: id, title: lesson.title, component: LessonPage, data: { lesson }, loadChildren };
}
