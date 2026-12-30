import { Component, input } from '@angular/core';

@Component({
  selector: 'app-default-error-page',
  template: `
    <div class="error-card">
      <h3 i18n="@@error.default">This page crashed, the rest still works</h3>
      <p>{{ error()?.message }}</p>
    </div>
  `,
})
export class DefaultErrorPage {
  readonly error = input<Error>();
}
