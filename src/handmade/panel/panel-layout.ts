import { Component, DestroyRef, inject, signal } from '@angular/core';
import { HutFacts } from '../../app/huts/hut-facts';
import { PanelList } from './panel-list';
import { PanelProfiles } from './panel-profiles';
import { PanelState } from './panel-state';

@Component({
  selector: 'app-panel-layout',
  imports: [HutFacts, PanelList, PanelProfiles],
  templateUrl: './panel-layout.html',
})
export class PanelLayout {
  protected readonly panel = inject(PanelState);
  protected readonly view = signal<'list' | 'profiles'>('list');

  constructor() {
    // Otherwise the panel is still open on the next visit.
    inject(DestroyRef).onDestroy(() => this.panel.close());
  }
}
