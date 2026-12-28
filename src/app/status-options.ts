import { ShipmentStatus } from './shipment.model';

export type StatusFilter = ShipmentStatus | 'all';

// Record<ShipmentStatus, ...>: adding a status to the model without a label won't compile
export const STATUS_LABELS: Record<ShipmentStatus, string> = {
  created: 'Created',
  in_transit: 'In transit',
  delivered: 'Delivered',
  delayed: 'Delayed',
};

// Used by the map pins and by the status totals, so the totals double as the map legend
export const STATUS_COLORS: Record<ShipmentStatus, string> = {
  created: '#64748b',
  in_transit: '#1d6fd1',
  delivered: '#2e8540',
  delayed: '#c8372d',
};

// Options for the status filter, shared by the Material and NG-ZORRO versions
export const STATUS_OPTIONS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  ...(Object.keys(STATUS_LABELS) as ShipmentStatus[]).map((value) => ({
    value,
    label: STATUS_LABELS[value],
  })),
];
