import { Component, type Signal, inject } from '@angular/core';
import { ROUTER_OUTLET_DATA } from '@angular/router';
import type { Hut } from '../../huts/huts';

@Component({
  selector: 'app-beds-tab',
  template: `<p i18n="@@tabs.bedsText">{{ hut().beds }} beds in shared rooms. Bring a sleeping bag liner.</p>`,
})
export class BedsTab {
  protected readonly hut = inject(ROUTER_OUTLET_DATA) as Signal<Hut>;
}
