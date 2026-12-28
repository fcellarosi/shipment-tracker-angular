import { ShipmentStatus } from './shipment.model';

export type StatusFilter = ShipmentStatus | 'all';

// Record<ShipmentStatus, ...>: adding a status to the model without a label won't compile
export const STATUS_LABELS: Record<ShipmentStatus, string> = {
  created: 'Created',
  in_transit: 'In transit',
  delivered: 'Delivered',
  delayed: 'Delayed',
};

// Options for the status filter, shared by the Material and NG-ZORRO versions
export const STATUS_OPTIONS: readonly { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  ...(Object.keys(STATUS_LABELS) as ShipmentStatus[]).map((value) => ({
    value,
    label: STATUS_LABELS[value],
  })),
];
