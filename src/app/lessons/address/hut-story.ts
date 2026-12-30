import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-story',
  imports: [HutFacts, RouterLink],
  templateUrl: './hut-story.html',
})
export class HutStory {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
