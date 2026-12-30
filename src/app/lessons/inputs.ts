import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink, type Routes } from '@angular/router';
import { HutFacts } from '../huts/hut-facts';
import { HUTS, findHut } from '../huts/huts';

// #region component
@Component({
  selector: 'app-hut-by-input',
  imports: [DecimalPipe, HutFacts, RouterLink],
  template: `
    <nav class="picks">
      @for (hut of huts; track hut.id) {
        <a [routerLink]="['..', hut.id]" queryParamsHandling="preserve" scroll="manual">{{ hut.name }}</a>
      }
    </nav>
    @if (hut(); as hut) {
      <app-hut-facts [hut]="hut" />
      <p>
        <ng-container i18n="@@inputs.altitude">Altitude in the unit from the URL:</ng-container>
        <strong data-testid="altitude">{{ hut.altitude * (unit() === 'ft' ? 3.281 : 1) | number: '1.0-0' }} {{ unit() }}</strong>
      </p>
    }
    <nav class="picks">
      <a [routerLink]="[]" [queryParams]="{ unit: 'm' }" scroll="manual" i18n="@@inputs.metres">Metres</a>
      <a [routerLink]="[]" [queryParams]="{ unit: 'ft' }" scroll="manual" i18n="@@inputs.feet">Feet</a>
    </nav>
  `,
})
export class HutByInput {
  /** From the path: ":hutId". */
  readonly hutId = input.required<string>();
  /** From the query: "?unit=ft". */
  readonly unit = input('m', { transform: (value?: string) => (value === 'ft' ? 'ft' : 'm') });

  protected readonly hut = computed(() => findHut(this.hutId()));
  protected readonly huts = HUTS;
}
// #endregion component

// #region routes
export default [
  { path: '', pathMatch: 'full', redirectTo: 'nebelstein' },
  { path: ':hutId', component: HutByInput },
] satisfies Routes;
// #endregion routes
