import { DatePipe } from '@angular/common';
import { Component, inject, resource } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { HutFacts } from '../../app/huts/hut-facts';
import { HutService } from '../../app/huts/hut-service';

@Component({
  selector: 'app-hut-weather',
  imports: [DatePipe, HutFacts],
  templateUrl: './hut-weather.html',
})
export class HutWeather {
  private readonly service = inject(HutService);
  private readonly hutId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('hutId') ?? undefined)),
  );

  protected readonly hut = resource({
    params: () => this.hutId(),
    loader: ({ params }) => this.service.load(params),
  });
  protected readonly weather = resource({
    params: () => this.hutId(),
    loader: ({ params }) => this.service.weather(params),
  });
}
