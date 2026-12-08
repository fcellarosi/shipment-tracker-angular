import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _loggedIn = signal(false);
  readonly isLoggedIn = this._loggedIn.asReadonly();

  signIn(): void {
    this._loggedIn.set(true);
  }

  signOut(): void {
    this._loggedIn.set(false);
  }
}