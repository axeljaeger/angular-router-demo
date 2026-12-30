import { Component, signal } from '@angular/core';
import { PackingList } from '../../app/lessons/reuse/packing-list';

@Component({
  selector: 'app-reuse-demo',
  imports: [PackingList],
  templateUrl: './reuse-demo.html',
})
export class ReuseDemo {
  protected readonly page = signal<'kept' | 'fresh'>('kept');
}
