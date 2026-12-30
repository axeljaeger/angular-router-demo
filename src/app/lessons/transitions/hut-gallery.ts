import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HutProfile } from '../../huts/hut-profile';
import { HUTS } from '../../huts/huts';

@Component({
  selector: 'app-hut-gallery',
  imports: [HutProfile, RouterLink],
  templateUrl: './hut-gallery.html',
})
export class HutGallery {
  protected readonly huts = HUTS;
}
