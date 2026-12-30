import { Component, type ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-guest-book-entry',
  imports: [RouterLink],
  templateUrl: './guest-book-entry.html',
})
export class GuestBookEntry {
  protected readonly text = signal('');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private decide: ((leave: boolean) => void) | undefined;

  /** Asks only if there is something to lose. */
  mayLeave(): boolean | Promise<boolean> {
    if (!this.text()) return true;
    const dialog = this.dialog().nativeElement;
    dialog.returnValue = '';
    if (!dialog.open) dialog.showModal();
    return new Promise((resolve) => (this.decide = resolve));
  }

  protected answer(value: string): void {
    this.decide?.(value === 'leave');
  }
}
