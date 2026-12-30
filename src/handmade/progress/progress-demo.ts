import { Component, inject } from '@angular/core';
import { KeyValuePipe } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../app/huts/huts';
import { Activity } from './activity';

@Component({
  selector: 'app-progress-demo',
  imports: [KeyValuePipe, RouterLink, RouterOutlet],
  templateUrl: './progress-demo.html',
})
export class ProgressDemo {
  protected readonly activity = inject(Activity);
  protected readonly huts = HUTS.slice(0, 3);
}
