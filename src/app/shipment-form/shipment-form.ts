import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { ShipmentsService } from '../shipment.service';
import { CITY_NAMES } from '../cities';
import { UiLibraryService } from '../ui-library-service';
import { createShipmentForm } from './shipment-form.factory';
import { ShipmentFormMaterial } from '../shipment-form-material/shipment-form-material';
import { ShipmentFormZorro } from '../shipment-form-zorro/shipment-form-zorro';

@Component({
  selector: 'app-shipment-form',
  imports: [ShipmentFormMaterial, ShipmentFormZorro],
  templateUrl: './shipment-form.html',
})
export class ShipmentForm {
  private readonly service = inject(ShipmentsService);
  private readonly router = inject(Router);
  protected readonly ui = inject(UiLibraryService);

  readonly cities = CITY_NAMES;
  readonly form = createShipmentForm(inject(NonNullableFormBuilder));

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.service.create(this.form.getRawValue());
    this.router.navigateByUrl('/shipments');
  }
}