import { Component } from '@angular/core';
import { RouterLink, type Routes } from '@angular/router';
import { HUTS } from '../huts/huts';
import { HutFacts } from '../huts/hut-facts';

// #region component
@Component({
  selector: 'app-long-route',
  imports: [HutFacts, RouterLink],
  template: `
    <nav class="picks">
      @for (hut of huts; track hut.id) {
        <a [routerLink]="[]" [fragment]="hut.id">{{ hut.name }}</a>
      }
    </nav>
    @for (hut of huts; track hut.id) {
      <section class="stage" [id]="hut.id" tabindex="-1">
        <app-hut-facts [hut]="hut" />
        <a class="button" routerLink="../rest" i18n="@@scroll.rest">Take a break here</a>
      </section>
    }
  `,
})
export class LongRoute {
  protected readonly huts = HUTS;
}
// #endregion component

@Component({
  selector: 'app-rest',
  template: `<p i18n="@@scroll.restText">You are at the top of a new page. Now use the back button.</p>`,
})
export class Rest {}

export default [
  { path: '', pathMatch: 'full', redirectTo: 'route' },
  { path: 'route', component: LongRoute },
  { path: 'rest', component: Rest },
] satisfies Routes;
