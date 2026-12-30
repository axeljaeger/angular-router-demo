import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import { HUTS, findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-page',
  imports: [DecimalPipe, HutFacts, RouterLink],
  templateUrl: './hut-page.html',
})
export class HutPage {
  /** From the path: ":hutId". */
  readonly hutId = input.required<string>();
  /** From the query: "?unit=ft". */
  readonly unit = input('m', { transform: (value?: string) => (value === 'ft' ? 'ft' : 'm') });

  protected readonly hut = computed(() => findHut(this.hutId()));
  protected readonly huts = HUTS;
}
