import { JsonPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import { HUTS, findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-compare',
  imports: [HutFacts, JsonPipe, RouterLink],
  templateUrl: './hut-compare.html',
})
export class HutCompare {
  // "?hut=a" on its own is a string after a reload.
  readonly hut = input<string | string[]>();
  // Always an array, also without any value.
  protected readonly ids = computed(() => [this.hut() ?? []].flat());

  protected readonly huts = HUTS;
  protected readonly find = findHut;

  protected toggled(id: string): string[] {
    const ids = this.ids();
    return ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];
  }
}
