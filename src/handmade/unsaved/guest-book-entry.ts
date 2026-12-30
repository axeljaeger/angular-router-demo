import { Component, type ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-guest-book-entry',
  templateUrl: './guest-book-entry.html',
})
export class GuestBookEntry {
  protected readonly text = signal('');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly router = inject(Router);
  private target = '';

  /** Every link on this page has to go through here. */
  protected leaveTo(url: string): void {
    this.target = url;
    if (this.text()) {
      this.dialog().nativeElement.showModal();
    } else {
      void this.router.navigateByUrl(url);
    }
  }

  protected answer(value: string): void {
    if (value === 'leave') void this.router.navigateByUrl(this.target);
  }
}
