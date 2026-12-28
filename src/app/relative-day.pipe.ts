import { Pipe, PipeTransform } from '@angular/core';
import { isoDate } from './dates';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

// '2027-01-03' -> "in 3 days", "tomorrow", "2 days ago"
@Pipe({ name: 'relativeDay' })
export class RelativeDayPipe implements PipeTransform {
  transform(date: string): string {
    // Date.parse reads both yyyy-MM-dd strings as UTC midnight, so the difference is whole days
    const days = (Date.parse(date) - Date.parse(isoDate())) / MS_PER_DAY;
    return formatter.format(days, 'day');
  }
}
