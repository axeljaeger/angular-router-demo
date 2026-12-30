import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-resources-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './resources-demo.html',
})
export class ResourcesDemo {
  protected readonly huts = HUTS.slice(0, 3);
}
