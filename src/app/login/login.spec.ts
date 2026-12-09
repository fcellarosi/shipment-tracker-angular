import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { Login } from './login';
import { AuthService } from '../auth.service';

describe('Login', () => {
  function setup(returnUrl: string | null) {
    TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: convertToParamMap(returnUrl ? { returnUrl } : {}) } },
        },
      ],
    });
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(Login);
    fixture.nativeElement.querySelector('button').click();
    return { navigate };
  }

  it('signs the user in and goes back to the page they asked for', () => {
    const { navigate } = setup('/shipments/new');
    expect(TestBed.inject(AuthService).isLoggedIn()).toBe(true);
    expect(navigate).toHaveBeenCalledWith('/shipments/new');
  });

  it('goes to /shipments when there is no returnUrl', () => {
    const { navigate } = setup(null);
    expect(navigate).toHaveBeenCalledWith('/shipments');
  });

  it('ignores an external returnUrl (open redirect protection)', () => {
    const { navigate } = setup('https://evil.example.com');
    expect(navigate).toHaveBeenCalledWith('/shipments');
  });
});
