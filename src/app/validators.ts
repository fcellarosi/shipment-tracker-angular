import { ValidatorFn } from '@angular/forms';

// Control-level validator: the ETA can't be in the past
export const notInPast: ValidatorFn = (control) => {
  const value = control.value as string;
  if (!value) return null;
  const today = new Date().toISOString().slice(0, 10);
  return value < today ? { pastDate: true } : null;
};

// Group-level validator: it needs two controls, so it lives on the FormGroup
export const differentCities: ValidatorFn = (group) => {
  const origin = group.get('origin')?.value;
  const destination = group.get('destination')?.value;
  return origin && destination && origin === destination ? { sameCity: true } : null;
};