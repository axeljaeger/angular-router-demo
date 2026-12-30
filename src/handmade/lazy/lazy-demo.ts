import { NgComponentOutlet } from '@angular/common';
import { Component, type Type, afterNextRender, signal } from '@angular/core';

type LoadPage = () => Promise<{ default: Type<unknown> }>;

@Component({
  selector: 'app-lazy-demo',
  imports: [NgComponentOutlet],
  templateUrl: './lazy-demo.html',
})
export class LazyDemo {
  protected readonly pages = signal<Record<string, LoadPage>>({
    flora: () => import('../../app/lessons/lazy/flora'),
    knots: () => import('../../app/lessons/lazy/knots'),
  });
  protected readonly page = signal<Type<unknown> | null>(null);
  private latest = '';

  constructor() {
    // Preload the flowers. The browser keeps the module.
    afterNextRender(() => void this.pages()['flora']!());
  }

  protected install(): void {
    const marmots: LoadPage = () => import('../../app/lessons/lazy/marmots');
    this.pages.update((pages) => ({ ...pages, marmots }));
  }

  protected async open(name: string): Promise<void> {
    this.latest = name;
    const module = await this.pages()[name]!();
    // Another page may have been opened in the meantime.
    if (this.latest === name) this.page.set(module.default);
  }
}
