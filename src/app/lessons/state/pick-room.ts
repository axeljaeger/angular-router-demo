import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-pick-room',
  imports: [RouterLink],
  templateUrl: './pick-room.html',
})
export class PickRoom {
  protected readonly huts = HUTS;
}
