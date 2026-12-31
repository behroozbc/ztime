import { Component, computed, inject, input, output } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Dayjs } from 'dayjs';
import { ZoroastrianDate } from '../../../Services/zoroastrian-date';
import { ZoroastrianCalendarDay } from '../shared/calendar-day/zoroastrian-calendar-day';
import { ZoroastrianCalendarNavigation } from '../shared/navigation/zoroastrian-calendar-navigation';
import { ZoroastrianMonthSegment, ZOROASTRIAN_MONTH_RANGES } from '../shared/zoroastrian-calendar-periods';

@Component({
  selector: 'app-zoroastrian-month-calendar',
  imports: [TranslocoPipe, ZoroastrianCalendarDay, ZoroastrianCalendarNavigation],
  templateUrl: './zoroastrian-month-calendar.html',
  styleUrl: './zoroastrian-month-calendar.css',
})
export class ZoroastrianMonthCalendar {
  /** تاریخی که ماه و روزهای تقویم بر اساس آن ساخته می‌شوند. */
  readonly currentDate = input.required<Dayjs>();
  /** تاریخ امروز برای مشخص‌کردن روز جاری در تقویم. */
  readonly today = input.required<Dayjs>();
  /** تاریخ انتخاب‌شده برای مشخص‌کردن روز منتخب. */
  readonly selectedDate = input.required<Dayjs>();
  /** زبان فعال رابط کاربری (مثلاً fa یا en). */
  readonly activeLang = input.required<string>();
  /** پس از جابه‌جایی ماه، تاریخ شروع ماه جدید را به والد می‌فرستد. */
  readonly periodChange = output<Dayjs>();
  /** تاریخ روزی را که کاربر انتخاب کرده به والد می‌فرستد. */
  readonly dateSelected = output<Dayjs>();
  /** وقتی کاربر دکمهٔ امروز را می‌زند، از والد درخواست بازگشت به امروز می‌کند. */
  readonly todayRequested = output<void>();
  private readonly dateService = inject(ZoroastrianDate);
  private readonly transloco = inject(TranslocoService);

  readonly monthSegments = computed<ZoroastrianMonthSegment[]>(() => {
    const date = this.currentDate();
    const yearStart = date.calendar('jalali').startOf('year');
    const month = this.dateService.getMonth(date);

    if (month === 13) {
      const yearLength = yearStart.add(1, 'year').diff(yearStart, 'day');
      const count = yearLength - 360;
      return [{
        id: 'panje',
        startDay: 1,
        endDay: count,
        dates: Array.from({ length: count }, (_, index) => yearStart.add(360 + index, 'day')),
      }];
    }

    const monthStart = yearStart.add((month - 1) * 30, 'day');
    return ZOROASTRIAN_MONTH_RANGES.map((range) => ({
      ...range,
      dates: Array.from(
        { length: range.endDay - range.startDay + 1 },
        (_, index) => monthStart.add(range.startDay - 1 + index, 'day'),
      ),
    }));
  });

  periodHeading(): string {
    const date = this.currentDate();
    const year = new Intl.NumberFormat(this.activeLang()).format(this.dateService.getYear(date));
    return `${this.monthName(date)} ${year}`;
  }

  translate(key: string): string {
    return this.transloco.translate(key, {}, this.activeLang());
  }

  moveMonth(direction: -1 | 1) {
    const date = this.currentDate();
    const yearStart = date.calendar('jalali').startOf('year');
    const targetMonth = this.dateService.getMonth(date) + direction;

    if (targetMonth < 1) {
      this.periodChange.emit(yearStart.subtract(1, 'year').add(360, 'day'));
    } else if (targetMonth > 13) {
      this.periodChange.emit(yearStart.add(1, 'year'));
    } else {
      this.periodChange.emit(yearStart.add((targetMonth - 1) * 30, 'day'));
    }
  }

  private monthName(date: Dayjs): string {
    return this.translate(this.dateService.monthKey(date));
  }
}
