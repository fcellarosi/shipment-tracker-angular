import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Shipment } from './shipment.model';

@Injectable({ providedIn: 'root' })
export class ShipmentsService {
  private readonly http = inject(HttpClient);

  private readonly _shipments = signal<Shipment[]>([]);
  readonly shipments = this._shipments.asReadonly();
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  load(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<Shipment[]>('shipments.json').subscribe({
      next: (data) => {
        this._shipments.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load shipments.');
        this.loading.set(false);
      },
    });
  }
}