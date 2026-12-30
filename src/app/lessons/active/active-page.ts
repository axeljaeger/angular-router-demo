import { Component, computed, input } from '@angular/core';
import { HutFacts } from '../../huts/hut-facts';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-active-page',
  imports: [HutFacts],
  template: `
    @if (hut(); as hut) {
      <app-hut-facts [hut]="hut" />
    }
  `,
})
export class ActivePage {
  readonly hutId = input<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
