import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { AuthService } from './auth.service';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([])] });
  });

  it('shows the navigation and the UI library selector', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelector('nav')?.textContent).toContain('Shipments');
    expect(el.querySelector<HTMLSelectElement>('header select')?.value).toBe('material');
  });

  it('switches between Sign in and Sign out', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Sign in');

    TestBed.inject(AuthService).signIn();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Sign out');
  });
});
