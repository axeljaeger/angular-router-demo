import { Service } from '@angular/core';
import { type Hut, findHut } from './huts';

export interface Weather {
  celsius: number;
  /** Kilometres per hour. */
  wind: number;
  measuredAt: Date;
}

/** Stands in for a backend: real data, artificial delay, real failures. */
@Service()
export class HutService {
  async load(id: string): Promise<Hut> {
    await delay(700);
    const hut = findHut(id);
    if (!hut) throw new Error($localize`:@@service.notFound:There is no hut called “${id}:id:”.`);
    return hut;
  }

  async weather(id: string): Promise<Weather> {
    await delay(1600);
    const altitude = findHut(id)?.altitude ?? 1500;
    return {
      celsius: Math.round(24 - altitude / 150 + Math.random() * 6),
      wind: Math.round(5 + Math.random() * 40),
      measuredAt: new Date(),
    };
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
