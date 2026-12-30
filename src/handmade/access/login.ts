import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Session } from '../../app/lessons/access/session';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly route = inject(ActivatedRoute);
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected signIn(): void {
    this.session.role.set('warden');
    const returnTo = this.route.snapshot.queryParamMap.get('returnTo');
    void this.router.navigateByUrl(returnTo ?? '/access', { replaceUrl: true });
  }
}
