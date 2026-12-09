import { Shipment } from '../shipment.model';

export const MOCK_SHIPMENTS: Shipment[] = [
  { id: 'S-1001', reference: 'REF-1', customer: 'Gulf Fresh Foods', origin: 'Jebel Ali', destination: 'Abu Dhabi', status: 'in_transit', eta: '2026-12-10', lat: 24.75, lng: 54.95 },
  { id: 'S-1002', reference: 'REF-2', customer: 'Al Noor Trading', origin: 'Dubai', destination: 'Sharjah', status: 'delivered', eta: '2026-12-05', lat: 25.34, lng: 55.42 },
  { id: 'S-1003', reference: 'REF-3', customer: 'Desert Tools LLC', origin: 'Abu Dhabi', destination: 'Al Ain', status: 'delayed', eta: '2026-12-12', lat: 24.2, lng: 55.74 },
];
