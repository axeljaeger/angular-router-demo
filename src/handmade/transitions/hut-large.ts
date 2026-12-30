import { Component, computed, inject, input } from '@angular/core';
import { HutFacts } from '../../app/huts/hut-facts';
import { HUTS } from '../../app/huts/huts';
import { AnimatedNavigation } from './animated-navigation';

@Component({
  selector: 'app-hut-large',
  imports: [HutFacts],
  templateUrl: './hut-large.html',
})
export class HutLarge {
  readonly hutId = input.required<string>();
  protected readonly animated = inject(AnimatedNavigation);
  private readonly index = computed(() => Math.max(0, HUTS.findIndex((hut) => hut.id === this.hutId())));

  protected readonly hut = computed(() => HUTS[this.index()]!);
  protected readonly next = computed(() => HUTS[(this.index() + 1) % HUTS.length]!);
  protected readonly previous = computed(() => HUTS.at(this.index() - 1)!);
}
