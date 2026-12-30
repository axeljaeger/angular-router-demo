import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { HUTS } from '../../app/huts/huts';
import { PanelState } from './panel-state';

@Component({
  selector: 'app-panel-list',
  imports: [DecimalPipe],
  templateUrl: './panel-list.html',
})
export class PanelList {
  protected readonly panel = inject(PanelState);
  protected readonly huts = HUTS;
}
