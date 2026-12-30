import { Component, input } from '@angular/core';
import { type CanMatchFn, type ResolveFn, RouterLink, RouterOutlet, type Routes } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { type Hut, findHut } from '../huts/huts';

@Component({
  selector: 'app-errors-demo',
  imports: [RouterLink, RouterOutlet],
  template: `
    <nav class="picks">
      <a routerLink="hut/gamsegg" scroll="manual" i18n="@@errors.fine">A hut that exists</a>
      <a routerLink="hut/atlantis" scroll="manual" i18n="@@errors.unknown">A hut that does not exist</a>
      <a routerLink="lift" scroll="manual" i18n="@@errors.broken">A page that crashes</a>
      <a routerLink="lift-default" scroll="manual" i18n="@@errors.brokenDefault">Crash without its own error page</a>
    </nav>
    <router-outlet />
  `,
})
export class ErrorsDemo {}

@Component({
  selector: 'app-known-hut',
  imports: [HutFacts],
  template: `<app-hut-facts [hut]="hut()" />`,
})
export class KnownHut {
  readonly hut = input.required<Hut>();
}

@Component({
  selector: 'app-unknown-hut',
  template: `<h4 i18n="@@errors.unknownTitle">We do not know this hut</h4><p i18n="@@errors.unknownText">The address stays as it is.</p>`,
})
export class UnknownHut {}

@Component({
  selector: 'app-lift',
  template: `<p>{{ status().nextDeparture.toLocaleTimeString() }}</p>`,
})
export class Lift {
  /** Crashes on purpose: nobody passes a status. */
  protected status(): { nextDeparture: Date } {
    return JSON.parse('{}');
  }
}

// #region error-component
@Component({
  selector: 'app-lift-error',
  template: `
    <div class="error-card">
      <h4 i18n="@@errors.lift">The lift is out of order, please walk</h4>
      <p><code>{{ error()?.message }}</code></p>
    </div>
  `,
})
export class LiftError {
  readonly error = input<Error>();
}
// #endregion error-component

@Component({
  selector: 'app-pick-page',
  template: `<p i18n="@@errors.pick">Pick a page. The frame around it survives each of them.</p>`,
})
export class PickPage {}

// #region routes
const hutExists: CanMatchFn = (_route, segments) => findHut(segments[1]?.path) !== undefined;
const hutById: ResolveFn<Hut> = ({ params }) => findHut(params['hutId'])!;

export default [
  {
    path: '',
    component: ErrorsDemo,
    children: [
      { path: '', pathMatch: 'full', component: PickPage },
      {
        path: 'hut/:hutId',
        component: KnownHut,
        canMatch: [hutExists],
        resolve: { hut: hutById },
      },
      { path: 'lift', component: Lift, errorComponent: LiftError },
      { path: 'lift-default', component: Lift },
      { path: '**', component: UnknownHut },
    ],
  },
] satisfies Routes;
// #endregion routes
