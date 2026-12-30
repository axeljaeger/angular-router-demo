import { Service, signal } from '@angular/core';

export interface Crumb {
  title: string;
  url: string;
}

@Service()
export class Trail {
  readonly crumbs = signal<Crumb[]>([]);
}
