import { JsonPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { HUTS, findHut } from '../../app/huts/huts';

@Component({
  selector: 'app-hut-compare',
  imports: [HutFacts, JsonPipe, RouterLink],
  templateUrl: './hut-compare.html',
})
export class HutCompare {
  // "?huts=a,b" is one text.
  readonly huts = input<string>();
  // "".split(",") would be a list with one entry.
  protected readonly ids = computed(() => {
    const huts = this.huts();
    return huts ? huts.split(',') : [];
  });

  protected readonly all = HUTS;
  protected readonly find = findHut;

  protected toggled(id: string): string | null {
    const ids = this.ids();
    const next = ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id];
    return next.join(',') || null;
  }
}
