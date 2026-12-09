import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { ShipmentFormZorro } from './shipment-form-zorro';
import { createShipmentForm } from '../shipment-form/shipment-form.factory';
import { CITY_NAMES } from '../cities';

describe('ShipmentFormZorro', () => {
  async function render() {
    const form = createShipmentForm(new FormBuilder().nonNullable);
    const fixture = TestBed.createComponent(ShipmentFormZorro);
    fixture.componentRef.setInput('form', form);
    fixture.componentRef.setInput('cities', CITY_NAMES);
    await fixture.whenStable();
    return { fixture, form, el: fixture.nativeElement as HTMLElement };
  }

  it('shows no errors before the user interacts', async () => {
    const { el } = await render();
    expect(el.querySelectorAll('.ant-form-item-explain-error').length).toBe(0);
  });

  it('shows an error for every empty field once touched', async () => {
    const { fixture, form, el } = await render();
    form.markAllAsTouched();
    fixture.changeDetectorRef.markForCheck();
    await fixture.whenStable();

    const errors = Array.from(el.querySelectorAll('.ant-form-item-explain-error')).map((e) => e.textContent?.trim());
    expect(errors).toEqual(Array(4).fill('This field is required.'));
  });

  it('emits submitted when the form is submitted', async () => {
    const { fixture, el } = await render();
    const submitted = vi.fn();
    fixture.componentInstance.submitted.subscribe(submitted);

    el.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    expect(submitted).toHaveBeenCalledTimes(1);
  });
});
