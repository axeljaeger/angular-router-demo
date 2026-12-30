import { Component, computed, input } from '@angular/core';
import { HutFacts } from '../../huts/hut-facts';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-by-id',
  imports: [HutFacts],
  templateUrl: './hut-by-id.html',
})
export class HutById {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
