import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutProfile } from '../../huts/hut-profile';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-panel-profiles',
  imports: [HutProfile, RouterLink],
  templateUrl: './panel-profiles.html',
})
export class PanelProfiles {
  protected readonly huts = HUTS;
}
