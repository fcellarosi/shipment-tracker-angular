import { formatDate } from '@angular/common';

// The user's local date as yyyy-MM-dd, moved by a number of days.
// Not toISOString(): that is UTC, so in Dubai (UTC+4) it still says "yesterday" until 4 am.
export function isoDate(daysFromToday = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);
  return formatDate(date, 'yyyy-MM-dd', 'en-US');
}
