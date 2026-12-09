import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  of,
  startWith,
  switchMap,
  tap,
} from 'rxjs';
import { ShipmentsService } from '../shipment.service';
import { ShipmentStatus } from '../shipment.model';
import { UiLibraryService } from '../ui-library-service';
import { ShipmentTableMaterial } from '../shipment-table-material/shipment-table-material';
import { ShipmentTableZorro } from '../shipment-table-zorro/shipment-table-zorro';
import { ShipmentMap } from '../shipment-map/shipment-map';

type StatusFilter = ShipmentStatus | 'all';

@Component({
  selector: 'app-shipment-list',
  imports: [ReactiveFormsModule, ShipmentTableMaterial, ShipmentTableZorro, ShipmentMap],
  templateUrl: './shipment-list.html',
})
export class ShipmentList {
  private readonly service = inject(ShipmentsService);
  protected readonly ui = inject(UiLibraryService);

  readonly searchControl = new FormControl('', { nonNullable: true });
  readonly statusControl = new FormControl<StatusFilter>('all', { nonNullable: true });

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  private readonly term$ = this.searchControl.valueChanges.pipe(
    startWith(this.searchControl.value),
    debounceTime(300),
    distinctUntilChanged(),
  );

  private readonly status$ = this.statusControl.valueChanges.pipe(
    startWith(this.statusControl.value),
  );

  readonly shipments = toSignal(
    combineLatest([this.term$, this.status$]).pipe(
      tap(() => {
        this.loading.set(true);
        this.error.set(null);
      }),
      switchMap(([term, status]) =>
        this.service.search(term, status).pipe(
          catchError(() => {
            this.error.set('Could not load shipments.');
            return of([]);
          }),
          tap(() => this.loading.set(false)),
        ),
      ),
    ),
    { initialValue: [] },
  );

  readonly total = computed(() => this.shipments().length);
}