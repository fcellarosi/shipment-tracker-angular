import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';
import { RelativeDayPipe } from '../relative-day.pipe';
import { StatusBadge } from '../status-badge/status-badge';
import { Shipment } from '../shipment.model';

@Component({
  selector: 'app-shipment-table-zorro',
  imports: [NzTableModule, DatePipe, RelativeDayPipe, StatusBadge],
  templateUrl: './shipment-table-zorro.html',
})
export class ShipmentTableZorro {
  readonly shipments = input.required<Shipment[]>();
  readonly selectedId = input<string | null>(null);
  readonly shipmentSelected = output<string>();
}
