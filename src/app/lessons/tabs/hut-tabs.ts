import { Component, computed, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { findHut } from '../../huts/huts';

@Component({
  selector: 'app-hut-tabs',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './hut-tabs.html',
})
export class HutTabs {
  readonly hutId = input.required<string>();
  protected readonly hut = computed(() => findHut(this.hutId()));
}
