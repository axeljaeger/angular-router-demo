import { NgComponentOutlet } from '@angular/common';
import { Component, type Type, afterNextRender, signal } from '@angular/core';

const PAGES = {
  flora: () => import('../../app/lessons/lazy/flora'),
  knots: () => import('../../app/lessons/lazy/knots'),
};

@Component({
  selector: 'app-lazy-demo',
  imports: [NgComponentOutlet],
  templateUrl: './lazy-demo.html',
})
export class LazyDemo {
  protected readonly page = signal<Type<unknown> | null>(null);
  private latest?: keyof typeof PAGES;

  constructor() {
    // Preload the flowers. The browser keeps the module.
    afterNextRender(() => void PAGES.flora());
  }

  protected async open(name: keyof typeof PAGES): Promise<void> {
    this.latest = name;
    const module = await PAGES[name]();
    // Another page may have been opened in the meantime.
    if (this.latest === name) this.page.set(module.default);
  }
}
