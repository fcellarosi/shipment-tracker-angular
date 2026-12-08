import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  signIn(): void {
    this.auth.signIn();
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    // Only accept internal paths, never an external URL
    this.router.navigateByUrl(returnUrl?.startsWith('/') ? returnUrl : '/shipments');
  }
}