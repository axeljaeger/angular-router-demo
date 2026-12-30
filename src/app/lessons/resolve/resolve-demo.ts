import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-resolve-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './resolve-demo.html',
})
export class ResolveDemo {
  protected readonly huts = HUTS.slice(0, 3);
}
