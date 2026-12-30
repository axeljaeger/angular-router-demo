import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-reuse-demo',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './reuse-demo.html',
})
export class ReuseDemo {}
