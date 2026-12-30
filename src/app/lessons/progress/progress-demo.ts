import { Component, computed, inject } from '@angular/core';
import { KeyValuePipe } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../huts/huts';
import { PageViews } from './page-views';

@Component({
  selector: 'app-progress-demo',
  imports: [KeyValuePipe, RouterLink, RouterOutlet],
  templateUrl: './progress-demo.html',
})
export class ProgressDemo {
  private readonly router = inject(Router);
  protected readonly views = inject(PageViews);

  protected readonly busy = computed(
    () => this.router.currentNavigation() !== null,
  );

  protected readonly huts = HUTS.slice(0, 3);
}
