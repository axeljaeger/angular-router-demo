import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Session } from './session';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  readonly returnTo = input<string>();
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected signIn(): void {
    this.session.role.set('warden');
    void this.router.navigateByUrl(this.returnTo() ?? '/access', { replaceUrl: true });
  }
}
