import { Component, input } from '@angular/core';

@Component({
  selector: 'app-lift-error',
  templateUrl: './lift-error.html',
})
export class LiftError {
  readonly error = input<Error>();
}
