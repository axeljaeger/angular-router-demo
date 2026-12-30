import { Component, inject, input, resource } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HutFacts } from '../../app/huts/hut-facts';
import { HutService } from '../../app/huts/hut-service';

@Component({
  selector: 'app-resolved-hut',
  imports: [DecimalPipe, HutFacts, RouterLink],
  templateUrl: './resolved-hut.html',
})
export class ResolvedHut {
  readonly hutId = input.required<string>();
  readonly unit = input<string>();
  private readonly service = inject(HutService);

  protected readonly hut = resource({
    params: () => this.hutId(),
    loader: ({ params }) => this.service.load(params),
  });
}
