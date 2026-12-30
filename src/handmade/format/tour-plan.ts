import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS, findHut } from '../../app/huts/huts';
import { toList, toParam } from './list-param';

@Component({
  selector: 'app-tour-plan',
  imports: [RouterLink],
  templateUrl: './tour-plan.html',
})
export class TourPlan {
  readonly stage = input([], { transform: toList });

  protected readonly toParam = toParam;
  protected readonly huts = HUTS;
  protected readonly find = findHut;
}
