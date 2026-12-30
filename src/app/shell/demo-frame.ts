import { Location } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTrace } from './router-trace';

/** Shows tab title, URL and router events around a demo. */
@Component({
  selector: 'app-demo-frame',
  templateUrl: './demo-frame.html',
})
export class DemoFrame {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  protected readonly location = inject(Location);
  protected readonly navigations = inject(RouterTrace).navigations;

  protected readonly page = computed(() => {
    // Both are plain getters. The signal says when to read them again.
    this.router.lastSuccessfulNavigation();
    this.navigations();
    return { url: decodeURI(this.location.path(true)), title: this.title.getTitle() };
  });
}
