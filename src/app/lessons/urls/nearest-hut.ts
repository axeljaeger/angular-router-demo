import { DecimalPipe } from '@angular/common';
import { Component, computed, input, numberAttribute } from '@angular/core';
import { HutFacts } from '../../huts/hut-facts';
import { nearestHut } from '../../huts/huts';

@Component({
  selector: 'app-nearest-hut',
  imports: [DecimalPipe, HutFacts],
  templateUrl: './nearest-hut.html',
})
export class NearestHut {
  readonly lat = input.required({ transform: numberAttribute });
  readonly lng = input.required({ transform: numberAttribute });
  protected readonly hut = computed(() => nearestHut(this.lat(), this.lng()));
}
