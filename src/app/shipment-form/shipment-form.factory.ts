import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { differentCities, notInPast } from '../validators';

export function createShipmentForm(fb: NonNullableFormBuilder) {
  return fb.group(
    {
      customer: ['', [Validators.required, Validators.minLength(3)]],
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      eta: ['', [Validators.required, notInPast]],
    },
    { validators: differentCities },
  );
}

export type ShipmentFormGroup = ReturnType<typeof createShipmentForm>;