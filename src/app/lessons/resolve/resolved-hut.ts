import { DatePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { HutFacts } from '../../huts/hut-facts';
import type { Hut } from '../../huts/huts';

@Component({
  selector: 'app-resolved-hut',
  imports: [DatePipe, HutFacts],
  templateUrl: './resolved-hut.html',
})
export class ResolvedHut {
  // Never undefined: the component exists only once the data is there.
  readonly hut = input.required<Hut>();
  readonly loadedAt = input.required<Date>();

  private readonly router = inject(Router);

  protected reload(): void {
    void this.router.navigateByUrl(this.router.url, { onSameUrlNavigation: 'reload' });
  }
}
