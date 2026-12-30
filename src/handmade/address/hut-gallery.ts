import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../app/huts/huts';
import { MaskedNavigation } from './masked-navigation';

@Component({
  selector: 'app-hut-gallery',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './hut-gallery.html',
})
export class HutGallery {
  protected readonly masked = inject(MaskedNavigation);
  protected readonly huts = HUTS;
}
