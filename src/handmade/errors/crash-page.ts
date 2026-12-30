import { Component, computed, inject } from '@angular/core';
import { CrashHandler } from './crash-handler';

@Component({
  selector: 'app-crash-page',
  templateUrl: './crash-page.html',
})
export class CrashPage {
  private readonly crash = inject(CrashHandler);
  protected readonly message = computed(() => String(this.crash.last()));
}
