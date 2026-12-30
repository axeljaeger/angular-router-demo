import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-panel-list',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './panel-list.html',
})
export class PanelList {
  protected readonly huts = HUTS;
}
