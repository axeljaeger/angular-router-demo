import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { HutProfile } from './hut-profile';
import type { Hut } from './huts';

@Component({
  selector: 'app-hut-facts',
  imports: [DecimalPipe, HutProfile],
  template: `
    <h4>{{ hut().name }}</h4>
    <app-hut-profile [hut]="hut()" />
    <dl>
      <div><dt i18n="@@hut.altitude">Altitude</dt><dd>{{ hut().altitude | number }} m</dd></div>
      <div><dt i18n="@@hut.ascent">Ascent</dt><dd>{{ hut().ascent | number }} h</dd></div>
      <div><dt i18n="@@hut.beds">Beds</dt><dd>{{ hut().beds }}</dd></div>
    </dl>
  `,
})
export class HutFacts {
  readonly hut = input.required<Hut>();
}
