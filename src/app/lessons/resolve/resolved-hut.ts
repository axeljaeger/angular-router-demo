import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import type { Hut } from '../../huts/huts';

@Component({
  selector: 'app-resolved-hut',
  imports: [DatePipe, DecimalPipe, HutFacts, RouterLink],
  templateUrl: './resolved-hut.html',
})
export class ResolvedHut {
  // Never undefined: without data there is no component.
  readonly hut = input.required<Hut>();
  readonly loadedAt = input.required<Date>();
  readonly unit = input<string>();

  private readonly router = inject(Router);

  protected reload(): void {
    void this.router.navigateByUrl(this.router.url, { onSameUrlNavigation: 'reload' });
  }
}
