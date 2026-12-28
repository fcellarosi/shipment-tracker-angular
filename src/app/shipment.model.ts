export type ShipmentStatus = 'created' | 'in_transit' | 'delivered' | 'delayed';

export interface Shipment {
  id: string;
  reference: string;
  customer: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  eta: string;
  lat: number;
  lng: number;
}

// A row of shipments.json: the ETA is relative to today, so the demo data never goes stale
export type ShipmentRecord = Omit<Shipment, 'eta'> & { etaInDays: number };

export interface NewShipment {
  customer: string;
  origin: string;
  destination: string;
  eta: string;
}
