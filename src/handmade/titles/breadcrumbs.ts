import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trail } from './trail';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  templateUrl: './breadcrumbs.html',
})
export class Breadcrumbs {
  protected readonly crumbs = inject(Trail).crumbs;
}
