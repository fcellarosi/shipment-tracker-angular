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

export interface NewShipment {
  customer: string;
  origin: string;
  destination: string;
  eta: string;
}