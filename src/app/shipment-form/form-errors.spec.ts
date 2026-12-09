import { FormBuilder } from '@angular/forms';
import { createShipmentForm } from './shipment-form.factory';
import { errorMessage } from './form-errors';

describe('errorMessage', () => {
  const newForm = () => createShipmentForm(new FormBuilder().nonNullable);

  it('shows nothing until the user has touched the field', () => {
    expect(errorMessage(newForm(), 'customer')).toBeNull();
  });

  it('shows the message of the first error once touched', () => {
    const form = newForm();
    form.controls.customer.markAsTouched();
    expect(errorMessage(form, 'customer')).toBe('This field is required.');

    form.controls.customer.setValue('ab');
    expect(errorMessage(form, 'customer')).toBe('At least 3 characters.');

    form.controls.customer.setValue('Gulf Fresh Foods');
    expect(errorMessage(form, 'customer')).toBeNull();
  });

  it('shows the group-level sameCity error under destination', () => {
    const form = newForm();
    form.patchValue({ origin: 'Dubai', destination: 'Dubai' });
    form.controls.destination.markAsTouched();

    expect(errorMessage(form, 'destination')).toBe('Origin and destination must be different.');
    expect(errorMessage(form, 'origin')).toBeNull();
  });
});
