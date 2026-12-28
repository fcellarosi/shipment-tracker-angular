import { Component, input, output } from '@angular/core';
import { ShipmentStatus } from '../shipment.model';
import { STATUS_COLORS, STATUS_LABELS, StatusFilter } from '../status-options';

// Totals per status. Each one is also a filter, and its dot matches the pins on the map.
@Component({
  selector: 'app-status-summary',
  templateUrl: './status-summary.html',
})
export class StatusSummary {
  readonly counts = input.required<Record<ShipmentStatus, number>>();
  readonly selected = input.required<StatusFilter>();
  readonly selectedChange = output<StatusFilter>();

  protected readonly statuses = Object.keys(STATUS_LABELS) as ShipmentStatus[];
  protected readonly labels = STATUS_LABELS;
  protected readonly colors = STATUS_COLORS;

  // Pressing the active status again removes the filter
  protected toggle(status: ShipmentStatus): void {
    this.selectedChange.emit(this.selected() === status ? 'all' : status);
  }
}
