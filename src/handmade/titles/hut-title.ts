import { Component, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { findHut } from '../../app/huts/huts';
import { Trail } from './trail';

@Component({
  selector: 'app-hut-title',
  template: `<p>The title sits in the frame above.</p>`,
})
export class HutTitle {
  readonly hutId = input.required<string>();

  constructor() {
    const title = inject(Title);
    const trail = inject(Trail);

    // Every page needs this block and has to know its parents.
    effect(() => {
      const name = findHut(this.hutId())?.name ?? this.hutId();
      title.setTitle(`${name} · Waypost`);
      trail.crumbs.set([
        { title: 'Huts', url: '/titles' },
        { title: name, url: `/titles/hut/${this.hutId()}` },
      ]);
    });
  }
}
