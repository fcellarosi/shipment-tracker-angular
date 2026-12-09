import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { StatusBadge } from '../status-badge/status-badge';
import { Shipment } from '../shipment.model';

@Component({
  selector: 'app-shipment-table-material',
  imports: [MatTableModule, DatePipe, StatusBadge],
  templateUrl: './shipment-table-material.html',
})
export class ShipmentTableMaterial {
  readonly shipments = input.required<Shipment[]>();
  protected readonly columns = ['id', 'customer', 'route', 'status', 'eta'];
}