import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUTS } from '../../app/huts/huts';

interface Options {
  sort: string;
  beds: number;
}

const DEFAULTS: Options = { sort: 'name', beds: 0 };

function unpack(text?: string): Options {
  try {
    return { ...DEFAULTS, ...JSON.parse(text ?? '{}') };
  } catch {
    return DEFAULTS; // somebody edited the address
  }
}

@Component({
  selector: 'app-hut-table',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './hut-table.html',
})
export class HutTable {
  readonly options = input(DEFAULTS, { transform: unpack });

  protected readonly huts = computed(() =>
    HUTS.filter((hut) => hut.beds >= this.options().beds).sort((a, b) =>
      this.options().sort === 'altitude' ? b.altitude - a.altitude : a.name.localeCompare(b.name),
    ),
  );

  protected packed(change: Partial<Options>): { options: string } {
    return { options: JSON.stringify({ ...this.options(), ...change }) };
  }
}
