import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-hut-gallery',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './hut-gallery.html',
})
export class HutGallery {
  protected readonly huts = HUTS;
}
