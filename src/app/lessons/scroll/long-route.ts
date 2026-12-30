import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-long-route',
  imports: [HutFacts, RouterLink],
  templateUrl: './long-route.html',
})
export class LongRoute {
  protected readonly huts = HUTS;
}
