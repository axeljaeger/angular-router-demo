import { Component, signal } from '@angular/core';
import { HUTS } from '../../app/huts/huts';
import { BedsTab, KitchenTab } from './other-tabs';
import { WayTab } from './way-tab';

@Component({
  selector: 'app-hut-tabs',
  imports: [BedsTab, KitchenTab, WayTab],
  templateUrl: './hut-tabs.html',
})
export class HutTabs {
  protected readonly hut = HUTS[1]!;
  protected readonly tab = signal<'way' | 'beds' | 'kitchen'>('way');
}
