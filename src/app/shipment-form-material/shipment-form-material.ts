import { Component, input, output } from '@angular/core';
import { AbstractControl, FormGroupDirective, NgForm, ReactiveFormsModule } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ShipmentFormGroup } from '../shipment-form/shipment-form.factory';
import { errorMessage } from '../shipment-form/form-errors';

// mat-error only appears when the control itself is invalid.
// 'sameCity' lives on the FormGroup, so destination needs its own matcher.
class SameCityErrorMatcher implements ErrorStateMatcher {
  isErrorState(control: AbstractControl | null, form: FormGroupDirective | NgForm | null): boolean {
    return !!control?.touched && (control.invalid || !!form?.form.hasError('sameCity'));
  }
}

@Component({
  selector: 'app-shipment-form-material',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './shipment-form-material.html',
  styleUrl: './shipment-form-material.css',
})
export class ShipmentFormMaterial {
  readonly form = input.required<ShipmentFormGroup>();
  readonly cities = input.required<readonly string[]>();
  readonly submitted = output<void>();

  protected readonly errorMessage = errorMessage;
  protected readonly sameCityMatcher = new SameCityErrorMatcher();
}