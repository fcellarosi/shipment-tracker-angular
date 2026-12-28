import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
// Default import, not `import * as L`: the namespace import is a frozen copy in the production bundle,
// so the plugin below could not add L.markerClusterGroup to it
import L from 'leaflet';
import 'leaflet.markercluster';
import { Shipment, ShipmentStatus } from '../shipment.model';

const STATUS_COLORS: Record<ShipmentStatus, string> = {
  created: '#78909c',
  in_transit: '#1e88e5',
  delivered: '#43a047',
  delayed: '#e53935',
};

const UAE_CENTER: L.LatLngExpression = [24.9, 55.2];

@Component({
  selector: 'app-shipment-map',
  templateUrl: './shipment-map.html',
  styleUrl: './shipment-map.css',
})
export class ShipmentMap {
  readonly shipments = input.required<Shipment[]>();

  private readonly container = viewChild.required<ElementRef<HTMLDivElement>>('map');
  private map?: L.Map;
  private readonly cluster = L.markerClusterGroup({ showCoverageOnHover: false });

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
      this.renderMarkers(this.shipments());
    });

    // Re-draw the markers every time the (filtered) list changes
    effect(() => this.renderMarkers(this.shipments()));

    // Free Leaflet's listeners and DOM when the component is destroyed
    inject(DestroyRef).onDestroy(() => this.map?.remove());
  }

  private renderMarkers(shipments: Shipment[]): void {
    if (!this.map) return; // the effect can run before the map exists

    this.cluster.clearLayers();
    const markers = shipments.map((s) =>
      L.marker([s.lat, s.lng], { icon: this.iconFor(s.status) }).bindPopup(this.popupFor(s)),
    );
    this.cluster.addLayers(markers);

    if (markers.length) {
      this.map.fitBounds(this.cluster.getBounds(), { padding: [30, 30], maxZoom: 11 });
    }
  }

  // Built with textContent, not an HTML string: the customer name comes from user input,
  // so interpolating it into HTML would open an XSS hole
  private popupFor(s: Shipment): HTMLElement {
    const el = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = `${s.id} · ${s.customer}`;
    const route = document.createElement('div');
    route.textContent = `${s.origin} → ${s.destination}`;
    el.append(title, route);
    return el;
  }

  private iconFor(status: ShipmentStatus): L.DivIcon {
    return L.divIcon({
      className: 'status-pin',
      html: `<span style="background:${STATUS_COLORS[status]}"></span>`,
      iconSize: [18, 18],
    });
  }
}