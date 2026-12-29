import { Component, computed, inject, input, output } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Dayjs } from 'dayjs';
import { ZoroastrianDate } from '../../../Services/zoroastrian-date';
import { ZoroastrianCalendarDay } from '../shared/calendar-day/zoroastrian-calendar-day';
import { ZoroastrianCalendarNavigation } from '../shared/navigation/zoroastrian-calendar-navigation';
import { ZoroastrianWeekSegment, ZOROASTRIAN_WEEK_RANGES } from '../shared/zoroastrian-calendar-periods';

@Component({
  selector: 'app-zoroastrian-week-calendar',
  imports: [ZoroastrianCalendarDay, ZoroastrianCalendarNavigation, TranslocoPipe],
  templateUrl: './zoroastrian-week-calendar.html',
  styleUrl: './zoroastrian-week-calendar.css',
})
export class ZoroastrianWeekCalendar {
  /** تاریخی که هفتهٔ شامل آن در نما نمایش داده می‌شود. */
  readonly currentDate = input.required<Dayjs>();
  /** تاریخ امروز برای مشخص‌کردن روز جاری در تقویم. */
  readonly today = input.required<Dayjs>();
  /** تاریخ انتخاب‌شده برای مشخص‌کردن روز منتخب. */
  readonly selectedDate = input.required<Dayjs>();
  /** زبان فعال رابط کاربری (مثلاً fa یا en). */
  readonly activeLang = input.required<string>();
  /** پس از جابه‌جایی هفته، تاریخ شروع هفتهٔ مقصد را به والد می‌فرستد. */
  readonly periodChange = output<Dayjs>();
  /** تاریخ روزی را که کاربر انتخاب کرده به والد می‌فرستد. */
  readonly dateSelected = output<Dayjs>();
  /** وقتی کاربر دکمهٔ امروز را می‌زند، از والد درخواست بازگشت به امروز می‌کند. */
  readonly todayRequested = output<void>();
  private readonly dateService = inject(ZoroastrianDate);
  private readonly transloco = inject(TranslocoService);

  readonly currentWeek = computed(() => {
    const date = this.currentDate();
    const segments = this.segmentsFor(date);
    return segments.find((segment) =>
      segment.dates.some((itemDate) => itemDate.isSame(date, 'day')),
    ) ?? segments[0];
  });

  periodHeading(): string {
    return `${this.monthName(this.currentDate())} · ${this.weekSegmentName(this.currentWeek().id)}`;
  }

  weekSegmentName(id: string): string {
    return this.translate(`calendar.weekSegments.${id}`);
  }

  translate(key: string): string {
    return this.transloco.translate(key, {}, this.activeLang());
  }

  moveWeek(direction: -1 | 1) {
    const date = this.currentDate();
    const yearStart = date.calendar('jalali').startOf('year');
    const month = this.dateService.getMonth(date);
    const currentSegment = this.currentWeek().id;

    if (currentSegment === 'panje') {
      this.periodChange.emit(
        direction < 0
          ? yearStart.add(353, 'day')
          : yearStart.add(1, 'year'),
      );
      return;
    }

    const segmentIndex = Number(currentSegment) - 1;
    const targetIndex = segmentIndex + direction;
    if (targetIndex >= 0 && targetIndex < ZOROASTRIAN_WEEK_RANGES.length) {
      this.periodChange.emit(
        this.segmentStart(yearStart, month, ZOROASTRIAN_WEEK_RANGES[targetIndex]),
      );
      return;
    }

    if (direction > 0) {
      this.periodChange.emit(
        month === 12
          ? yearStart.add(360, 'day')
          : this.segmentStart(yearStart, month + 1, ZOROASTRIAN_WEEK_RANGES[0]),
      );
      return;
    }

    if (month === 1) {
      this.periodChange.emit(yearStart.subtract(1, 'year').add(360, 'day'));
      return;
    }

    this.periodChange.emit(
      this.segmentStart(yearStart, month - 1, ZOROASTRIAN_WEEK_RANGES[3]),
    );
  }

  private segmentsFor(date: Dayjs): ZoroastrianWeekSegment[] {
    const yearStart = date.calendar('jalali').startOf('year');
    const month = this.dateService.getMonth(date);

    if (month === 13) {
      const count = yearStart.add(1, 'year').diff(yearStart, 'day') - 360;
      return [{
        id: 'panje',
        startDay: 1,
        endDay: count,
        dates: Array.from({ length: count }, (_, index) => yearStart.add(360 + index, 'day')),
      }];
    }

    const monthStart = yearStart.add((month - 1) * 30, 'day');
    return ZOROASTRIAN_WEEK_RANGES.map((range) => ({
      ...range,
      dates: Array.from(
        { length: range.endDay - range.startDay + 1 },
        (_, index) => monthStart.add(range.startDay - 1 + index, 'day'),
      ),
    }));
  }

  private monthName(date: Dayjs): string {
    return this.translate(this.dateService.monthKey(date));
  }

  private segmentStart(yearStart: Dayjs, month: number, range: { startDay: number }): Dayjs {
    return yearStart.add((month - 1) * 30 + range.startDay - 1, 'day');
  }
}
