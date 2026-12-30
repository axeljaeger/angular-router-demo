import { Component, type ElementRef, signal, viewChild } from '@angular/core';
import { type CanDeactivateFn, RouterLink, type Routes } from '@angular/router';

@Component({
  selector: 'app-guest-book-entry',
  imports: [RouterLink],
  template: `
    <label class="field">
      <span i18n="@@unsaved.label">Your entry in the guest book</span>
      <textarea rows="3" (input)="text.set(box.value)" #box></textarea>
    </label>
    <a class="button" routerLink="../view" scroll="manual" i18n="@@unsaved.leave">Enjoy the view instead</a>

    <dialog #dialog (close)="answer(dialog.returnValue)">
      <form method="dialog">
        <p i18n="@@unsaved.question">Your entry is not saved. Leave anyway?</p>
        <button value="stay" class="primary" i18n="@@unsaved.stay">Keep writing</button>
        <button value="leave" i18n="@@unsaved.discard">Discard entry</button>
      </form>
    </dialog>
  `,
})
// #region component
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
// #endregion component

@Component({
  selector: 'app-view-point',
  imports: [RouterLink],
  template: `
    <p i18n="@@unsaved.view">Clear sky, 80 kilometres of visibility.</p>
    <a class="button" routerLink="../entry" scroll="manual" i18n="@@unsaved.back">Write an entry</a>
  `,
})
export class ViewPoint {}

// #region routes
const askBeforeLeaving: CanDeactivateFn<GuestBookEntry> = (entry) => entry.mayLeave();

export default [
  { path: '', pathMatch: 'full', redirectTo: 'entry' },
  { path: 'entry', component: GuestBookEntry, canDeactivate: [askBeforeLeaving] },
  { path: 'view', component: ViewPoint },
] satisfies Routes;
// #endregion routes
