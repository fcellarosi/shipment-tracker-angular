import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, combineLatest, delay, map, shareReplay } from 'rxjs';
import { NewShipment, Shipment, ShipmentRecord, ShipmentStatus } from './shipment.model';
import { UAE_CITIES } from './cities';
import { isoDate } from './dates';

@Injectable({ providedIn: 'root' })
export class ShipmentsService {
  private readonly http = inject(HttpClient);

  // Loaded once and cached. The delay simulates latency on the first load only.
  private readonly all$ = this.http.get<ShipmentRecord[]>('shipments.json').pipe(
    map((records) =>
      records.map(({ etaInDays, ...rest }): Shipment => ({ ...rest, eta: isoDate(etaInDays) })),
    ),
    delay(400),
    shareReplay(1),
  );

  // Shipments created in the app, newest first
  private readonly created$ = new BehaviorSubject<Shipment[]>([]);

  private readonly list$ = combineLatest([this.all$, this.created$]).pipe(
    map(([all, created]) => [...created, ...all]),
  );

  search(term: string, status: ShipmentStatus | 'all'): Observable<Shipment[]> {
    const q = term.trim().toLowerCase();

    return this.list$.pipe(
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

  create(data: NewShipment): Shipment {
    const n = this.created$.value.length;
    const shipment: Shipment = {
      id: `S-${1015 + n}`,
      reference: `REF-${48227 + n}`,
      ...data,
      status: 'created',
      ...UAE_CITIES[data.origin],
    };
    this.created$.next([shipment, ...this.created$.value]);
    return shipment;
  }
}
