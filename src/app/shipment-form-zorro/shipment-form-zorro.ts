import { Component, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { ShipmentFormGroup } from '../shipment-form/shipment-form.factory';
import { errorMessage } from '../shipment-form/form-errors';

@Component({
  selector: 'app-shipment-form-zorro',
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule, NzSelectModule, NzButtonModule],
  templateUrl: './shipment-form-zorro.html',
  styleUrl: './shipment-form-zorro.css',
})
export class ShipmentFormZorro {
  readonly form = input.required<ShipmentFormGroup>();
  readonly cities = input.required<readonly string[]>();
  readonly submitted = output<void>();

  protected errorFor(field: string): string {
    return errorMessage(this.form(), field) ?? '';
  }

  // Explicit status, so both libraries show errors under the same rule
  protected statusFor(field: string): 'error' | '' {
    return this.errorFor(field) ? 'error' : '';
  }
}