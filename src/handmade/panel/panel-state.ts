import { Service, computed, signal } from '@angular/core';
import { findHut } from '../../app/huts/huts';

@Service()
export class PanelState {
  private readonly hutId = signal<string | undefined>(undefined);
  readonly hut = computed(() => findHut(this.hutId()));

  open(hutId: string): void {
    this.hutId.set(hutId);
  }

  close(): void {
    this.hutId.set(undefined);
  }
}
