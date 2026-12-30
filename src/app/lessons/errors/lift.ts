import { Component } from '@angular/core';

@Component({
  selector: 'app-lift',
  template: `<p>{{ status().nextDeparture.toLocaleTimeString() }}</p>`,
})
export class Lift {
  /** Crashes on purpose: nobody passes a status. */
  protected status(): { nextDeparture: Date } {
    return JSON.parse('{}');
  }
}
