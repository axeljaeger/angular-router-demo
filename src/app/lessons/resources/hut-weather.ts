import { DatePipe } from '@angular/common';
import { Component, type Resource, input } from '@angular/core';
import { HutFacts } from '../../huts/hut-facts';
import type { Weather } from '../../huts/hut-service';
import type { Hut } from '../../huts/huts';

@Component({
  selector: 'app-hut-weather',
  imports: [DatePipe, HutFacts],
  templateUrl: './hut-weather.html',
})
export class HutWeather {
  // Blocking: the plain value.
  readonly hut = input.required<Hut>();
  // Non-blocking: the resource itself, with loading and error state.
  readonly weather = input.required<Resource<Weather> & { reload(): boolean }>();
}
