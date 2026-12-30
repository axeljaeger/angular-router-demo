import { Component, effect, inject, input, resource } from '@angular/core';
import { HutFacts } from '../../app/huts/hut-facts';
import { HutService } from '../../app/huts/hut-service';
import { Activity } from './activity';

@Component({
  selector: 'app-visited-hut',
  imports: [HutFacts],
  template: `
    @if (hut.hasValue()) {
      <app-hut-facts [hut]="hut.value()" />
    }
  `,
})
export class VisitedHut {
  readonly hutId = input.required<string>();
  private readonly service = inject(HutService);
  private readonly activity = inject(Activity);

  protected readonly hut = resource({
    params: () => this.hutId(),
    loader: ({ params }) => this.activity.track(this.service.load(params)),
  });

  constructor() {
    // Also counts pages that were left while loading.
    effect(() => this.activity.count(`/progress/${this.hutId()}`));
  }
}
