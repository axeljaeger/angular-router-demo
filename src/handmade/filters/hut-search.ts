import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { HUTS } from '../../app/huts/huts';
import { FilterStore } from './filter-store';

@Component({
  selector: 'app-hut-search',
  imports: [DecimalPipe],
  templateUrl: './hut-search.html',
})
export class HutSearch {
  protected readonly filter = inject(FilterStore);

  protected readonly huts = computed(() =>
    HUTS.filter((hut) => hut.name.toLowerCase().includes(this.filter.q().toLowerCase())).sort((a, b) =>
      this.filter.sort() === 'altitude' ? b.altitude - a.altitude : a.name.localeCompare(b.name),
    ),
  );
}
