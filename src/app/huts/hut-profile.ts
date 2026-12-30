import { Component, computed, input } from '@angular/core';
import type { Hut } from './huts';

/** The way up as an elevation profile. */
@Component({
  selector: 'app-hut-profile',
  template: `
    <svg viewBox="0 0 240 80" preserveAspectRatio="none" aria-hidden="true">
      <polygon [attr.points]="'0,80 ' + line() + ' 240,80'" />
      <polyline [attr.points]="line()" />
    </svg>
  `,
})
export class HutProfile {
  readonly hut = input.required<Hut>();
  protected readonly line = computed(() => {
    const { profile } = this.hut();
    return profile
      .map((height, index) => `${(index * 240) / (profile.length - 1)},${78 - ((height - 800) / 1800) * 70}`)
      .join(' ');
  });
}
