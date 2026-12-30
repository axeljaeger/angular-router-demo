import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-panel-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './panel-layout.html',
})
export class PanelLayout {}
