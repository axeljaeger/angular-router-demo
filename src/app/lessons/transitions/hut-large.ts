import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-hut-large',
  imports: [HutFacts, RouterLink],
  templateUrl: './hut-large.html',
})
export class HutLarge {
  readonly hutId = input.required<string>();
  private readonly index = computed(() => Math.max(0, HUTS.findIndex((hut) => hut.id === this.hutId())));

  protected readonly hut = computed(() => HUTS[this.index()]!);
  protected readonly next = computed(() => HUTS[(this.index() + 1) % HUTS.length]!);
  protected readonly previous = computed(() => HUTS.at(this.index() - 1)!);
}
