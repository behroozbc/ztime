import { Injectable } from '@angular/core';
import dayjs, { Dayjs } from 'dayjs';

import jalaliday from 'jalaliday';
@Injectable({
  providedIn: 'root',
})
export class ZoroastrianDate {

  constructor() {
    dayjs.extend(jalaliday);
  }

  getDayOfYear(date: Dayjs): number {
    return (date.calendar('jalali').diff(dayjs(date.calendar('jalali').locale('en').format("YYYY-1-1"), { jalali: true }).calendar('jalali'), 'days')) + 1;
  }
  getDayOfMonth(date: Dayjs): number {
    const dayOfYear = this.getDayOfYear(date);
    return (dayOfYear % 30 || 30);
  }
  getMonth(date: Dayjs): number {
    return Math.ceil(this.getDayOfYear(date) / 30);
  }
  getYear(date: Dayjs): number {
    return date.calendar('jalali').year() + 2359;
  }
  getProgessedDays(date: Dayjs): number {
    return Math.round(this.getDayOfYear(date) * 100 / 365);
  }
  monthKey(date: Dayjs): string {
    const month = Math.min(this.getMonth(date), 13);
    return month === 13 ? 'calendar.panje' : `zoroastrianNames.months.${month}`;
  }
  dayKey(date: Dayjs): string {
    const ordinal = this.getDayOfYear(date);
    return ordinal > 360
      ? ordinal - 360 <= 5
        ? `zoroastrianNames.panje.${ordinal - 360}`
        : 'zoroastrianNames.panjeFallback'
      : `zoroastrianNames.days.${this.getDayOfMonth(date)}`;
  }
}
