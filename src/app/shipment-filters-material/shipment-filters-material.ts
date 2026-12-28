import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { STATUS_OPTIONS, StatusFilter } from '../status-options';

// Receives the FormControls from ShipmentList: the RxJS logic stays there, in one place
@Component({
  selector: 'app-shipment-filters-material',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './shipment-filters-material.html',
})
export class ShipmentFiltersMaterial {
  readonly search = input.required<FormControl<string>>();
  readonly status = input.required<FormControl<StatusFilter>>();
  protected readonly options = STATUS_OPTIONS;
}
