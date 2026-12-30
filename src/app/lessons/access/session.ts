import { Service, signal } from '@angular/core';

@Service()
export class Session {
  readonly role = signal<'visitor' | 'warden'>('visitor');
}
