import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { HutProfile } from '../../app/huts/hut-profile';
import type { Hut } from '../../app/huts/huts';

@Component({
  selector: 'app-way-tab',
  imports: [DecimalPipe, HutProfile],
  templateUrl: './way-tab.html',
})
export class WayTab {
  readonly hut = input.required<Hut>();
}
