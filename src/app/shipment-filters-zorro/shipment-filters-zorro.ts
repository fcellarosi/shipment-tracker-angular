import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { STATUS_OPTIONS, StatusFilter } from '../status-options';

// Same inputs as ShipmentFiltersMaterial, so ShipmentList can swap one for the other
@Component({
  selector: 'app-shipment-filters-zorro',
  imports: [ReactiveFormsModule, NzInputModule, NzSelectModule],
  templateUrl: './shipment-filters-zorro.html',
})
export class ShipmentFiltersZorro {
  readonly search = input.required<FormControl<string>>();
  readonly status = input.required<FormControl<StatusFilter>>();
  protected readonly options = STATUS_OPTIONS;
}
