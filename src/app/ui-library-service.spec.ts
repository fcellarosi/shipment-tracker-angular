import { TestBed } from '@angular/core/testing';
import { UiLibraryService } from './ui-library-service';

describe('UiLibraryService', () => {
  beforeEach(() => localStorage.clear());

  it('defaults to Angular Material', () => {
    expect(TestBed.inject(UiLibraryService).library()).toBe('material');
  });

  it('restores the library saved in localStorage', () => {
    localStorage.setItem('ui-library', 'zorro');
    expect(TestBed.inject(UiLibraryService).library()).toBe('zorro');
  });

  it('falls back to Material if the saved value is unknown', () => {
    localStorage.setItem('ui-library', 'bootstrap');
    expect(TestBed.inject(UiLibraryService).library()).toBe('material');
  });

  it('saves the new choice when it changes', () => {
    const service = TestBed.inject(UiLibraryService);
    service.library.set('zorro');
    TestBed.tick(); // runs pending effects
    expect(localStorage.getItem('ui-library')).toBe('zorro');
  });
});
