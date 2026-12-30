import { Component, computed, input } from '@angular/core';
import { RouterLink, type Routes } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { HutProfile } from '../huts/hut-profile';
import { HUTS } from '../huts/huts';

// #region list
@Component({
  selector: 'app-hut-gallery',
  imports: [HutProfile, RouterLink],
  template: `
    <ul class="profiles">
      @for (hut of huts; track hut.id) {
        <li>
          <a [routerLink]="hut.id" scroll="manual">
            {{ hut.name }}
            <app-hut-profile [hut]="hut" [style.view-transition-name]="'hut-' + hut.id" />
          </a>
        </li>
      }
    </ul>
  `,
})
export class HutGallery {
  protected readonly huts = HUTS;
}
// #endregion list

// #region detail
@Component({
  selector: 'app-hut-large',
  imports: [HutFacts, RouterLink],
  template: `
    <app-hut-facts class="large" [hut]="hut()" [style.view-transition-name]="'hut-' + hut().id" />
    <nav class="picks">
      <a [routerLink]="['..', previous().id]" info="previous" scroll="manual" i18n="@@transitions.previous">Previous hut</a>
      <a routerLink=".." scroll="manual" i18n="@@transitions.all">All huts</a>
      <a [routerLink]="['..', next().id]" info="next" scroll="manual" i18n="@@transitions.next">Next hut</a>
    </nav>
  `,
})
export class HutLarge {
  readonly hutId = input.required<string>();
  private readonly index = computed(() => Math.max(0, HUTS.findIndex((hut) => hut.id === this.hutId())));

  protected readonly hut = computed(() => HUTS[this.index()]!);
  protected readonly next = computed(() => HUTS[(this.index() + 1) % HUTS.length]!);
  protected readonly previous = computed(() => HUTS.at(this.index() - 1)!);
}
// #endregion detail

export default [
  { path: '', pathMatch: 'full', component: HutGallery, data: { animate: true } },
  { path: ':hutId', component: HutLarge, data: { animate: true } },
] satisfies Routes;
