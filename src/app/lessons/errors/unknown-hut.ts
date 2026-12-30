import { Component } from '@angular/core';

@Component({
  selector: 'app-unknown-hut',
  template: `<h4 i18n="@@errors.unknownTitle">We do not know this hut</h4><p i18n="@@errors.unknownText">The address stays as it is.</p>`,
})
export class UnknownHut {}
