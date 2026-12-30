import { DecimalPipe } from '@angular/common';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { HUTS, findHut } from '../../app/huts/huts';

@Component({
  selector: 'app-hut-page',
  imports: [DecimalPipe, HutFacts, RouterLink],
  templateUrl: './hut-page.html',
})
export class HutPage {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  private readonly hutId = signal('');
  protected readonly unit = signal<'m' | 'ft'>('m');

  protected readonly hut = computed(() => findHut(this.hutId()));
  protected readonly huts = HUTS;

  constructor() {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => this.hutId.set(params.get('hutId') ?? ''));

    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => this.unit.set(params.get('unit') === 'ft' ? 'ft' : 'm'));
  }
}
