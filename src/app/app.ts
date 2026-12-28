import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './auth.service';
import { UiLibrary, UiLibraryService } from './ui-library-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  protected readonly ui = inject(UiLibraryService);

  protected readonly libraries: readonly { value: UiLibrary; label: string }[] = [
    { value: 'material', label: 'Material' },
    { value: 'zorro', label: 'NG-ZORRO' },
  ];

  signOut(): void {
    this.auth.signOut();
    this.router.navigateByUrl('/shipments');
  }
}
