import { Component, inject } from '@angular/core';
import { HutProfile } from '../../app/huts/hut-profile';
import { HUTS } from '../../app/huts/huts';
import { PanelState } from './panel-state';

@Component({
  selector: 'app-panel-profiles',
  imports: [HutProfile],
  template: `
    @for (hut of huts; track hut.id) {
      <button type="button" (click)="panel.open(hut.id)">{{ hut.name }}<app-hut-profile [hut]="hut" /></button>
    }
  `,
})
export class PanelProfiles {
  protected readonly panel = inject(PanelState);
  protected readonly huts = HUTS;
}
