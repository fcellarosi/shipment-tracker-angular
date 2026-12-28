import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ShipmentsService } from './shipment.service';
import { isoDate } from './dates';
import { Shipment, ShipmentRecord } from './shipment.model';
import { MOCK_SHIPMENTS } from './testing/shipments.mock';

// What the JSON file contains: ETAs as days from today
const RECORDS: ShipmentRecord[] = MOCK_SHIPMENTS.map(({ eta, ...rest }, i) => ({
  ...rest,
  etaInDays: i,
}));

describe('ShipmentsService', () => {
  let service: ShipmentsService;
  let http: HttpTestingController;

  beforeEach(() => {
    vi.useFakeTimers(); // the service adds a fake 400 ms delay
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ShipmentsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify(); // fails if there are unexpected HTTP calls
    vi.useRealTimers();
  });

  // Subscribe, answer the HTTP call with mock data, skip the delay, return what was emitted
  function search(term: string, status: Parameters<ShipmentsService['search']>[1]): Shipment[] {
    let result: Shipment[] = [];
    service.search(term, status).subscribe((list) => (result = list));
    http.match('shipments.json').forEach((req) => req.flush(RECORDS));
    vi.advanceTimersByTime(400);
    return result;
  }

  it('returns everything with no filters', () => {
    expect(search('', 'all').map((s) => s.id)).toEqual(['S-1001', 'S-1002', 'S-1003']);
  });

  it('turns etaInDays into a date counted from today', () => {
    expect(search('', 'all').map((s) => s.eta)).toEqual([isoDate(0), isoDate(1), isoDate(2)]);
  });

  it('filters by status', () => {
    expect(search('', 'delayed').map((s) => s.id)).toEqual(['S-1003']);
  });

  it('searches across customer and cities, ignoring case and spaces', () => {
    expect(search('  ABU dhabi ', 'all').map((s) => s.id)).toEqual(['S-1001', 'S-1003']);
    expect(search('noor', 'all').map((s) => s.id)).toEqual(['S-1002']);
  });

  it('loads the JSON only once, however many searches run', () => {
    search('', 'all');
    service.search('dubai', 'all').subscribe();
    http.expectNone('shipments.json'); // cached by shareReplay
  });

  it('adds a created shipment at the top, with status "created" and city coordinates', () => {
    const created = service.create({
      customer: 'Falcon Pharma',
      origin: 'Dubai',
      destination: 'Fujairah',
      eta: '2027-01-10',
    });

    expect(created.status).toBe('created');
    expect(created.lat).toBeCloseTo(25.2048);
    expect(search('', 'all')[0].id).toBe(created.id);
  });
});
