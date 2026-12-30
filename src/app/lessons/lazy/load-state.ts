import { Component, inject, input } from '@angular/core';
import { RouterTrace } from '../../shell/router-trace';

/** Makes visible for the demo when the code of a page arrived. */
@Component({
  selector: 'app-load-state',
  templateUrl: './load-state.html',
})
export class LoadState {
  readonly path = input.required<string>();
  protected readonly loaded = inject(RouterTrace).loaded;
}
