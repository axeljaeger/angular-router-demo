import { Component, computed, input } from '@angular/core';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-beds-tab',
  template: `<p i18n="@@tabs.bedsText">{{ hut()?.beds }} beds in shared rooms. Bring a sleeping bag liner.</p>`,
})
export class BedsTab {
  // From ":hutId" of the parent route.
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
