import { DecimalPipe } from '@angular/common';
import { Component, computed, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-hut-table',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './hut-table.html',
})
export class HutTable {
  // Matrix params are inputs as well, always as text.
  readonly sort = input('name', { transform: (value?: string) => value ?? 'name' });
  readonly beds = input(0, { transform: (value: unknown) => numberAttribute(value, 0) });

  protected readonly options = computed(() => ({ sort: this.sort(), beds: this.beds() }));

  protected readonly huts = computed(() =>
    HUTS.filter((hut) => hut.beds >= this.beds()).sort((a, b) =>
      this.sort() === 'altitude' ? b.altitude - a.altitude : a.name.localeCompare(b.name),
    ),
  );
}
