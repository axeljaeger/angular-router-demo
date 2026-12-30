import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-hut-tabs',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './hut-tabs.html',
})
export class HutTabs {
  protected readonly hut = HUTS[1]!;
}
