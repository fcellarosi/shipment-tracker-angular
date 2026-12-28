import { FormControl, FormGroup } from '@angular/forms';
import { differentCities, notInPast } from './validators';

describe('notInPast', () => {
  // Freeze "today" so the test gives the same result on any day it runs
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09T10:00:00Z'));
  });
  afterEach(() => vi.useRealTimers());

  it('ignores an empty value (that is the job of Validators.required)', () => {
    expect(notInPast(new FormControl(''))).toBeNull();
  });

  it('accepts today and future dates', () => {
    expect(notInPast(new FormControl('2026-12-09'))).toBeNull();
    expect(notInPast(new FormControl('2027-01-15'))).toBeNull();
  });

  it('rejects a past date', () => {
    expect(notInPast(new FormControl('2026-12-08'))).toEqual({ pastDate: true });
  });

  it("uses the user's local date, not UTC, just after midnight", () => {
    vi.setSystemTime(new Date(2026, 11, 9, 0, 30)); // 00:30 local time on 9 December
    expect(notInPast(new FormControl('2026-12-08'))).toEqual({ pastDate: true });
    expect(notInPast(new FormControl('2026-12-09'))).toBeNull();
  });
});

describe('differentCities', () => {
  const group = (origin: string, destination: string) =>
    new FormGroup({ origin: new FormControl(origin), destination: new FormControl(destination) });

  it('rejects the same city for origin and destination', () => {
    expect(differentCities(group('Dubai', 'Dubai'))).toEqual({ sameCity: true });
  });

  it('accepts different cities', () => {
    expect(differentCities(group('Dubai', 'Sharjah'))).toBeNull();
  });

  it('stays quiet while one of the two is still empty', () => {
    expect(differentCities(group('', ''))).toBeNull();
    expect(differentCities(group('Dubai', ''))).toBeNull();
  });
});
