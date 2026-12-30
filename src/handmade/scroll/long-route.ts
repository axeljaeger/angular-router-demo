import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { HUTS } from '../../app/huts/huts';
import { ScrollMemory } from './scroll-memory';

@Component({
  selector: 'app-long-route',
  imports: [HutFacts, RouterLink],
  templateUrl: './long-route.html',
})
export class LongRoute {
  protected readonly huts = HUTS;

  constructor() {
    inject(ScrollMemory);
  }

  protected jumpTo(id: string): void {
    document.getElementById(id)?.scrollIntoView();
  }
}
