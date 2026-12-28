import { RelativeDayPipe } from './relative-day.pipe';
import { isoDate } from './dates';

describe('RelativeDayPipe', () => {
  const pipe = new RelativeDayPipe();

  it('describes a date relative to today', () => {
    expect(pipe.transform(isoDate(0))).toBe('today');
    expect(pipe.transform(isoDate(1))).toBe('tomorrow');
    expect(pipe.transform(isoDate(3))).toBe('in 3 days');
    expect(pipe.transform(isoDate(-2))).toBe('2 days ago');
  });
});
