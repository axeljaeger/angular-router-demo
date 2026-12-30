import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-aside',
  imports: [HutFacts, RouterLink],
  templateUrl: './hut-aside.html',
})
export class HutAside {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
