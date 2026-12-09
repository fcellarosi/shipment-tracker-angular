import { Component, computed, inject, input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { UiLibraryService } from '../ui-library-service';
import { ShipmentStatus } from '../shipment.model';

const STATUS_META: Record<ShipmentStatus, { label: string; zorro: string; matBg: string }> = {
  created:    { label: 'Created',    zorro: 'default', matBg: '#eceff1' },
  in_transit: { label: 'In transit', zorro: 'blue',    matBg: '#e3f2fd' },
  delivered:  { label: 'Delivered',  zorro: 'green',   matBg: '#e8f5e9' },
  delayed:    { label: 'Delayed',    zorro: 'red',     matBg: '#ffebee' },
};

@Component({
  selector: 'app-status-badge',
  imports: [MatChipsModule, NzTagModule],
  template: `
    @switch (ui.library()) {
      @case ('material') {
        <mat-chip-set>
          <mat-chip disableRipple [style.background-color]="meta().matBg">{{ meta().label }}</mat-chip>
        </mat-chip-set>
      }
      @case ('zorro') {
        <nz-tag [nzColor]="meta().zorro">{{ meta().label }}</nz-tag>
      }
    }
  `,
})
export class StatusBadge {
  protected readonly ui = inject(UiLibraryService);
  readonly status = input.required<ShipmentStatus>();
  protected readonly meta = computed(() => STATUS_META[this.status()]);
}