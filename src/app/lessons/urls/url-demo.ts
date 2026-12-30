import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-url-demo',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './url-demo.html',
})
export class UrlDemo {}
