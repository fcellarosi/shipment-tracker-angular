import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ShipmentsService } from '../shipment.service';
import { CITY_NAMES } from '../cities';
import { differentCities, notInPast } from '../validators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-shipment-form',
  imports: [ReactiveFormsModule],
  templateUrl: './shipment-form.html',
})
export class ShipmentForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(ShipmentsService);
  private readonly router = inject(Router);

  readonly cities = CITY_NAMES;
  readonly savedId = signal<string | null>(null);

  readonly form = this.fb.group(
    {
      customer: ['', [Validators.required, Validators.minLength(3)]],
      origin: ['', Validators.required],
      destination: ['', Validators.required],
      eta: ['', [Validators.required, notInPast]],
    },
    { validators: differentCities },
  );

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.service.create(this.form.getRawValue());
    this.router.navigateByUrl('/shipments');
  }
}