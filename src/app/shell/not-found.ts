import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1 i18n="@@notFound.title">No path leads here</h1>
    <p class="lead" i18n="@@notFound.text">The address stays as you typed it, so you can correct it. The wildcard route shows this page.</p>
    <a class="signpost" routerLink="/" i18n="@@notFound.home">Back to the overview</a>
  `,
})
export class NotFound {}
