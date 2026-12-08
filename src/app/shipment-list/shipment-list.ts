import { Component, OnInit, computed, inject } from '@angular/core';
import { ShipmentsService } from '../shipment.service';

@Component({
  selector: 'app-shipment-list',
  templateUrl: './shipment-list.html',
})
export class ShipmentList implements OnInit {
  private readonly service = inject(ShipmentsService);

  readonly shipments = this.service.shipments;
  readonly loading = this.service.loading;
  readonly error = this.service.error;
  readonly total = computed(() => this.shipments().length);

  ngOnInit(): void {
    this.service.load();
  }
}