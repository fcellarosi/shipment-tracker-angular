import { TestBed } from '@angular/core/testing';
import { StatusBadge } from './status-badge';
import { UiLibraryService } from '../ui-library-service';

describe('StatusBadge', () => {
  beforeEach(() => localStorage.clear());

  async function render(status: 'delayed' | 'in_transit') {
    const fixture = TestBed.createComponent(StatusBadge);
    fixture.componentRef.setInput('status', status); // required input
    await fixture.whenStable();
    return fixture;
  }

  it('renders a Material chip with a readable label', async () => {
    const el: HTMLElement = (await render('in_transit')).nativeElement;
    expect(el.querySelector('mat-chip')?.textContent?.trim()).toBe('In transit');
  });

  it('renders an NG-ZORRO tag when that library is selected', async () => {
    TestBed.inject(UiLibraryService).library.set('zorro');
    const el: HTMLElement = (await render('delayed')).nativeElement;

    expect(el.querySelector('mat-chip')).toBeNull();
    expect(el.querySelector('nz-tag')?.textContent?.trim()).toBe('Delayed');
  });
});
