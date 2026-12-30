import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS, findHut } from '../../huts/huts';

@Component({
  selector: 'app-tour-plan',
  imports: [RouterLink],
  templateUrl: './tour-plan.html',
})
export class TourPlan {
  // The same as with "?stage=a&stage=b".
  readonly stage = input([], {
    transform: (ids?: string | string[]) => [ids ?? []].flat(),
  });

  protected readonly huts = HUTS;
  protected readonly find = findHut;
}
