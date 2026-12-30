import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS } from '../../app/huts/huts';
import { Handover } from './handover';

@Component({
  selector: 'app-pick-room',
  imports: [RouterLink],
  templateUrl: './pick-room.html',
})
export class PickRoom {
  protected readonly handover = inject(Handover);
  protected readonly huts = HUTS;
}
