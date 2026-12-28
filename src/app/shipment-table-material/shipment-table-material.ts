import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { RelativeDayPipe } from '../relative-day.pipe';
import { StatusBadge } from '../status-badge/status-badge';
import { Shipment } from '../shipment.model';

@Component({
  selector: 'app-shipment-table-material',
  imports: [MatTableModule, DatePipe, RelativeDayPipe, StatusBadge],
  templateUrl: './shipment-table-material.html',
})
export class ShipmentTableMaterial {
  readonly shipments = input.required<Shipment[]>();
  readonly selectedId = input<string | null>(null);
  readonly shipmentSelected = output<string>();
  protected readonly columns = ['id', 'customer', 'route', 'status', 'eta'];
}
