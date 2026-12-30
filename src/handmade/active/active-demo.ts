import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../app/huts/huts';

@Component({
  selector: 'app-active-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './active-demo.html',
})
export class ActiveDemo {
  private readonly router = inject(Router);

  private readonly url = computed(() => {
    this.router.lastSuccessfulNavigation(); // read again after each navigation
    return this.router.url;
  });
  // Also true for "huts-for-sale".
  protected readonly inHuts = computed(() => this.url().startsWith('/active/huts'));
  // No longer true as soon as somebody adds "?sort=name".
  protected readonly onOverview = computed(() => this.url() === '/active/huts');

  protected readonly huts = HUTS;
}
