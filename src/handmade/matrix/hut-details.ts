import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { findHut } from '../../app/huts/huts';

@Component({
  selector: 'app-hut-details',
  imports: [HutFacts, RouterLink],
  templateUrl: './hut-details.html',
})
export class HutDetails {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
