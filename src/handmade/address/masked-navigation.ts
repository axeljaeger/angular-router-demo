import { Location } from '@angular/common';
import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';

@Service()
export class MaskedNavigation {
  private readonly location = inject(Location);
  private readonly router = inject(Router);

  async go(url: string, shownUrl: string): Promise<void> {
    const arrived = await this.router.navigateByUrl(url, { skipLocationChange: true });
    // The router does not know about this history entry.
    // "Back" to it opens the page of the shown address.
    if (arrived) this.location.go(shownUrl);
  }
}
