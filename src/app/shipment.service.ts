import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, map, shareReplay } from 'rxjs';
import { Shipment, ShipmentStatus } from './shipment.model';

@Injectable({ providedIn: 'root' })
export class ShipmentsService {
  private readonly http = inject(HttpClient);

  // One HTTP call, cached and shared by every search
  private readonly all$ = this.http
    .get<Shipment[]>('shipments.json')
    .pipe(shareReplay(1));

  search(term: string, status: ShipmentStatus | 'all'): Observable<Shipment[]> {
    const q = term.trim().toLowerCase();

    return this.all$.pipe(
      delay(400), // simulates network latency, remove it later if you want
      map((list) =>
        list.filter(
          (s) =>
            (status === 'all' || s.status === status) &&
            (!q ||
              [s.id, s.reference, s.customer, s.origin, s.destination].some((v) =>
                v.toLowerCase().includes(q),
              )),
        ),
      ),
    );
  }
}