import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { ShipmentFiltersMaterial } from './shipment-filters-material';
import { StatusFilter } from '../status-options';

describe('ShipmentFiltersMaterial', () => {
  it('writes what the user types into the control it receives', async () => {
    const search = new FormControl('', { nonNullable: true });
    const status = new FormControl<StatusFilter>('all', { nonNullable: true });
    const fixture = TestBed.createComponent(ShipmentFiltersMaterial);
    fixture.componentRef.setInput('search', search);
    fixture.componentRef.setInput('status', status);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;

    const input = el.querySelector<HTMLInputElement>('input[type=search]')!;
    input.value = 'dubai';
    input.dispatchEvent(new Event('input'));

    expect(search.value).toBe('dubai');
    expect(el.textContent).toContain('All statuses');
  });
});
