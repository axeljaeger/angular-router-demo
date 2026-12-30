import { Component, computed, input, signal } from '@angular/core';
import { findHut } from '../../app/huts/huts';
import { BedsTab } from './beds-tab';
import { KitchenTab } from './kitchen-tab';
import { WayTab } from './way-tab';

@Component({
  selector: 'app-hut-tabs',
  imports: [BedsTab, KitchenTab, WayTab],
  templateUrl: './hut-tabs.html',
})
export class HutTabs {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
  protected readonly tab = signal<'way' | 'beds' | 'kitchen'>('way');
}
