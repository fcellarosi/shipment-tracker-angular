import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
// Default import, not `import * as L`: the namespace import is a frozen copy in the production
// bundle, so the plugin below could not add L.markerClusterGroup to it
import L from 'leaflet';
import 'leaflet.markercluster';
import { UAE_CITIES } from '../cities';
import { Shipment, ShipmentStatus } from '../shipment.model';
import { STATUS_COLORS } from '../status-options';

const UAE_CENTER: L.LatLngExpression = [24.9, 55.2];

@Component({
  selector: 'app-shipment-map',
  templateUrl: './shipment-map.html',
  styleUrl: './shipment-map.css',
})
export class ShipmentMap {
  readonly shipments = input.required<Shipment[]>();
  readonly selectedId = input<string | null>(null);
  readonly shipmentSelected = output<string>();

  // Undefined when nothing is selected, or when the filters hide the selected shipment
  private readonly selected = computed(() =>
    this.shipments().find((s) => s.id === this.selectedId()),
  );

  private readonly container = viewChild.required<ElementRef<HTMLDivElement>>('map');
  private map?: L.Map;
  private readonly route = L.featureGroup();
  private readonly cluster = L.markerClusterGroup({
    showCoverageOnHover: false,
    iconCreateFunction: (cluster) =>
      L.divIcon({
        className: 'cluster-pin',
        html: `<span>${cluster.getChildCount()}</span>`,
        iconSize: [36, 36],
      }),
  });

  constructor() {
    // Leaflet needs a real DOM element with a size: create the map only after the first render
    afterNextRender(() => {
      this.map = L.map(this.container().nativeElement).setView(UAE_CENTER, 8);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        referrerPolicy: 'strict-origin-when-cross-origin',
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(this.map);
      this.cluster.addTo(this.map);
      this.route.addTo(this.map);
      this.draw(this.shipments(), this.selected());
    });

    // Re-draw every time the (filtered) list or the selection changes
    effect(() => this.draw(this.shipments(), this.selected()));

    // Free Leaflet's listeners and DOM when the component is destroyed
    inject(DestroyRef).onDestroy(() => this.map?.remove());
  }

  private draw(shipments: Shipment[], selected?: Shipment): void {
    if (!this.map) return; // the effect can run before the map exists

    this.cluster.clearLayers();
    this.route.clearLayers();

    // The selected shipment gets its own pin on the route, so it never hides inside a cluster
    this.cluster.addLayers(
      shipments
        .filter((s) => s !== selected)
        .map((s) =>
          L.marker([s.lat, s.lng], { icon: this.iconFor(s.status, 18), title: s.id }).on(
            'click',
            () => this.shipmentSelected.emit(s.id),
          ),
        ),
    );

    if (selected) {
      this.drawRoute(selected);
    } else if (shipments.length) {
      this.map.fitBounds(this.cluster.getBounds(), { padding: [30, 30], maxZoom: 11 });
    }
  }

  // Solid line: distance covered. Dashed line: distance still to go.
  private drawRoute(s: Shipment): void {
    const origin = UAE_CITIES[s.origin];
    const destination = UAE_CITIES[s.destination];
    const color = STATUS_COLORS[s.status];

    L.polyline([origin, s], { color, weight: 4 }).addTo(this.route);
    L.polyline([s, destination], { color, weight: 4, dashArray: '2 10' }).addTo(this.route);

    for (const [name, position] of [
      [s.origin, origin],
      [s.destination, destination],
    ] as const) {
      L.circleMarker(position, { radius: 6, color, weight: 3, fillColor: '#fff', fillOpacity: 1 })
        .bindTooltip(name, { permanent: true, direction: 'bottom', offset: [0, 8] })
        .addTo(this.route);
    }

    const pin = L.marker(s, { icon: this.iconFor(s.status, 26), zIndexOffset: 1000 })
      .bindPopup(this.popupFor(s), { autoPan: false })
      .addTo(this.route);

    // Room for the popup, which opens above the pin
    this.map!.fitBounds(this.route.getBounds(), {
      paddingTopLeft: [90, 110],
      paddingBottomRight: [90, 60],
      maxZoom: 11,
    });
    pin.openPopup();

    // On a phone the map sits above the list: bring it back into view
    this.container().nativeElement.scrollIntoView({ block: 'nearest' });
  }

  // Built with textContent, not an HTML string: the customer name comes from user input,
  // so interpolating it into HTML would open an XSS hole
  private popupFor(s: Shipment): HTMLElement {
    const el = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = s.customer;
    const details = document.createElement('div');
    details.textContent = `${s.id}, ${s.reference}`;
    el.append(title, details);
    return el;
  }

  private iconFor(status: ShipmentStatus, size: number): L.DivIcon {
    return L.divIcon({
      className: 'status-pin',
      html: `<span style="background:${STATUS_COLORS[status]}"></span>`,
      iconSize: [size, size],
    });
  }
}
