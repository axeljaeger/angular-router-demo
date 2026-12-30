import { APP_BASE_HREF } from '@angular/common';
import { Component, computed, inject, LOCALE_ID } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LESSON_GROUPS } from '../lessons/lessons';
import { FailedNavigation } from '../routing/failed-navigation';
import { RouterTrace } from './router-trace';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  private readonly baseHref = inject(APP_BASE_HREF);
  protected readonly locale = inject(LOCALE_ID);
  protected readonly failed = inject(FailedNavigation);
  protected readonly groups = LESSON_GROUPS;

  // #region progress
  protected readonly navigating = computed(
    () => this.router.currentNavigation() !== null,
  );
  // #endregion progress

  /** The same page in the other languages. A plain link, because the app has to restart. */
  protected readonly locales = computed(() => {
    this.router.lastSuccessfulNavigation();
    return [
      { code: 'en', name: 'English' },
      { code: 'de', name: 'Deutsch' },
    ].map((entry) => ({
      ...entry,
      href: this.baseHref.replace(/[^/]+\/$/, `${entry.code}`) + this.router.url,
    }));
  });

  constructor() {
    // Starts recording before the first navigation.
    inject(RouterTrace);
  }
}
