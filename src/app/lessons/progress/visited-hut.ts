import { Component, input } from '@angular/core';
import { HutFacts } from '../../huts/hut-facts';
import type { Hut } from '../../huts/huts';

@Component({
  selector: 'app-visited-hut',
  imports: [HutFacts],
  template: `<app-hut-facts [hut]="hut()" />`,
})
export class VisitedHut {
  readonly hut = input.required<Hut>();
}
