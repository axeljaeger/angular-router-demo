import { Component, computed, input } from '@angular/core';
import { HutFacts } from '../../huts/hut-facts';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-preview',
  imports: [HutFacts],
  template: `
    @if (hut(); as hut) {
      <p i18n="@@address.preview">Preview above the list. The address belongs to the full page.</p>
      <app-hut-facts [hut]="hut" />
    }
  `,
})
export class HutPreview {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
