import { FormGroup } from '@angular/forms';

const MESSAGES: Record<string, string> = {
  required: 'This field is required.',
  minlength: 'At least 3 characters.',
  pastDate: "ETA can't be in the past.",
  sameCity: 'Origin and destination must be different.',
};

export function errorMessage(form: FormGroup, field: string): string | null {
  const control = form.get(field);
  if (!control?.touched) return null;

  const controlError = Object.keys(control.errors ?? {})[0];
  if (controlError) return MESSAGES[controlError] ?? 'Invalid value.';

  // Group-level error, shown under the destination field
  if (field === 'destination' && form.hasError('sameCity')) return MESSAGES['sameCity'];

  return null;
}