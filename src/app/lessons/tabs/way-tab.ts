import { DecimalPipe } from '@angular/common';
import { Component, type Signal, inject } from '@angular/core';
import { ROUTER_OUTLET_DATA } from '@angular/router';
import { HutProfile } from '../../huts/hut-profile';
import type { Hut } from '../../huts/huts';

@Component({
  selector: 'app-way-tab',
  imports: [DecimalPipe, HutProfile],
  templateUrl: './way-tab.html',
})
export class WayTab {
  // What the parent put on its <router-outlet>.
  protected readonly hut = inject(ROUTER_OUTLET_DATA) as Signal<Hut>;
}
