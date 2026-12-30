import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../huts/huts';
import { Breadcrumbs } from './breadcrumbs';

@Component({
  selector: 'app-titles-demo',
  imports: [Breadcrumbs, RouterLink, RouterOutlet],
  templateUrl: './titles-demo.html',
})
export class TitlesDemo {
  protected readonly huts = HUTS.slice(0, 3);
}
