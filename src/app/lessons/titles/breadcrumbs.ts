import { Component, computed, inject } from '@angular/core';
import { type ActivatedRouteSnapshot, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink],
  templateUrl: './breadcrumbs.html',
})
export class Breadcrumbs {
  private readonly router = inject(Router);

  protected readonly crumbs = computed(() => {
    this.router.lastSuccessfulNavigation();
    const crumbs: { title: string; url: string }[] = [];
    let route: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    for (let url = ''; route; route = route.firstChild) {
      url += route.url.map((segment) => `/${segment.path}`).join('');
      // Only routes that define a title. Children inherit the others.
      if (route.routeConfig?.title && route.title) crumbs.push({ title: route.title, url });
    }
    return crumbs;
  });
}
