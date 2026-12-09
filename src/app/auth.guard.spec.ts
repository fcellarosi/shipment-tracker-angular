import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { authGuard } from './auth.guard';
import { AuthService } from './auth.service';

describe('authGuard', () => {
  // Functional guards need an injection context to call inject()
  const runGuard = (url: string) =>
    TestBed.runInInjectionContext(() =>
      authGuard({} as ActivatedRouteSnapshot, { url } as RouterStateSnapshot),
    );

  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('lets a signed-in user through', () => {
    TestBed.inject(AuthService).signIn();
    expect(runGuard('/shipments/new')).toBe(true);
  });

  it('redirects a signed-out user to /login, remembering where they were going', () => {
    const result = runGuard('/shipments/new');
    const router = TestBed.inject(Router);

    expect(result).toBeInstanceOf(UrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe(
      router.serializeUrl(router.createUrlTree(['/login'], { queryParams: { returnUrl: '/shipments/new' } })),
    );
  });
});
