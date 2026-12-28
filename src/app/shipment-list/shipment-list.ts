import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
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
import { StatusFilter } from '../status-options';
import { UiLibraryService } from '../ui-library-service';
import { ShipmentTableMaterial } from '../shipment-table-material/shipment-table-material';
import { ShipmentTableZorro } from '../shipment-table-zorro/shipment-table-zorro';
import { ShipmentFiltersMaterial } from '../shipment-filters-material/shipment-filters-material';
import { ShipmentFiltersZorro } from '../shipment-filters-zorro/shipment-filters-zorro';
import { StatusSummary } from '../status-summary/status-summary';
import { ShipmentMap } from '../shipment-map/shipment-map';

@Component({
  selector: 'app-shipment-list',
  imports: [
    ShipmentFiltersMaterial,
    ShipmentFiltersZorro,
    ShipmentTableMaterial,
    ShipmentTableZorro,
    ShipmentMap,
    StatusSummary,
  ],
  templateUrl: './shipment-list.html',
})
export class ShipmentList {
  private readonly service = inject(ShipmentsService);
  private readonly injector = inject(Injector);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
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

  // The shipment highlighted in the table and drawn on the map
  readonly selectedId = signal<string | null>(null);

  // The status filter as a signal; requireSync is safe because status$ starts with a value
  protected readonly status = toSignal(this.status$, { requireSync: true });

  // Totals ignore the filters: they describe the whole fleet, not the current search
  private readonly allShipments = toSignal(
    this.service.search('', 'all').pipe(catchError(() => of([]))),
    { initialValue: [] },
  );
  protected readonly statusCounts = computed(() => {
    const counts: Record<ShipmentStatus, number> = {
      created: 0,
      in_transit: 0,
      delivered: 0,
      delayed: 0,
    };
    for (const s of this.allShipments()) counts[s.status]++;
    return counts;
  });

  // On desktop, also bring the row into view. On a phone the map is above the list, so scrolling
  // to the row would hide the route just drawn.
  protected selectFromMap(id: string): void {
    this.selectedId.set(id);
    if (window.innerWidth < 1024) return;
    afterNextRender(
      () => this.host.querySelector('.is-selected')?.scrollIntoView({ block: 'center' }),
      { injector: this.injector },
    );
  }

  // Clicking the selected row again deselects it, and the map goes back to all shipments
  protected toggleSelection(id: string): void {
    this.selectedId.update((current) => (current === id ? null : id));
  }
}
