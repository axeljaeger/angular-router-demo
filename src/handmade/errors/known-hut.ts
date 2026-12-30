import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { findHut } from '../../app/huts/huts';

@Component({
  selector: 'app-known-hut',
  imports: [HutFacts],
  template: `
    @if (hut(); as hut) {
      <app-hut-facts [hut]="hut" />
    } @else {
      <h4>We do not know this hut</h4>
      <p>The address stays as it is.</p>
    }
  `,
})
export class KnownHut {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, { requireSync: true });
  protected readonly hut = computed(() => findHut(this.params().get('hutId') ?? undefined));
}
