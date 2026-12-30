import { Component, input } from '@angular/core';
import type { Hut } from '../../app/huts/huts';

@Component({ selector: 'app-beds-tab', template: `<p>{{ hut().beds }} beds in shared rooms.</p>` })
export class BedsTab {
  readonly hut = input.required<Hut>();
}

@Component({ selector: 'app-kitchen-tab', template: `<p>Warm food until 7 pm.</p>` })
export class KitchenTab {}
