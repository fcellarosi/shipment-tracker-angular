import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';
import { StatusBadge } from '../status-badge/status-badge';
import { Shipment } from '../shipment.model';

@Component({
  selector: 'app-shipment-table-zorro',
  imports: [NzTableModule, DatePipe, StatusBadge],
  templateUrl: './shipment-table-zorro.html',
})
export class ShipmentTableZorro {
  readonly shipments = input.required<Shipment[]>();
}