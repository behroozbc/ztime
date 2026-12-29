import { Component, computed, inject, input, signal } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import dayjs, { Dayjs } from 'dayjs';
import { ZoroastrianDate } from '../../Services/zoroastrian-date';
import { DatejsPipe } from '../../pipes/persian-date/datejs-pipe';

type CalendarView = 'month' | 'week';

@Component({
  selector: 'app-zoroastrian-civil-calendar',
  imports: [DatejsPipe, TranslocoPipe],
  templateUrl: './zoroastrian-civil-calendar.html',
  styleUrl: './zoroastrian-civil-calendar.css',
})
export class ZoroastrianCivilCalendar {
  readonly today = input.required<Dayjs>();
  readonly activeLang = input.required<string>();
  readonly view = signal<CalendarView>('month');
  private readonly pageDate = signal<Dayjs | null>(null);
  private readonly selected = signal<Dayjs | null>(null);
  private readonly weekdayKeys = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
  ];
  private readonly dateService = inject(ZoroastrianDate);
  private readonly transloco = inject(TranslocoService);

  readonly displayedDate = computed(() => this.pageDate() ?? this.selected() ?? this.today());
  readonly selectedDate = computed(() => this.selected() ?? this.today());

  readonly weekdays = computed(() => {
    const firstDay = this.weekStartDay();
    return Array.from({ length: 7 }, (_, index) => this.weekdayKeys[(firstDay + index) % 7]);
  });

  readonly monthCells = computed(() => {
    const date = this.displayedDate();
    const yearStart = date.calendar('jalali').startOf('year');
    const ordinal = this.dateService.getDayOfYear(date);
    const monthIndex = ordinal > 360 ? 13 : Math.ceil(ordinal / 30);
    const start = yearStart.add((monthIndex - 1) * 30, 'day');
    const yearLength = yearStart.add(1, 'year').diff(yearStart, 'day');
    const dayCount = monthIndex === 13 ? yearLength - 360 : 30;
    const offset = (start.day() - this.weekStartDay() + 7) % 7;

    return [
      ...Array<Dayjs | null>(offset).fill(null),
      ...Array.from({ length: dayCount }, (_, index) => start.add(index, 'day')),
    ];
  });

  readonly weekDates = computed(() => {
    const date = this.displayedDate();
    const offset = (date.day() - this.weekStartDay() + 7) % 7;
    const start = date.startOf('day').subtract(offset, 'day');
    return Array.from({ length: 7 }, (_, index) => start.add(index, 'day'));
  });

  readonly periodHeading = computed(() => {
    if (this.view() === 'week') {
      const dates = this.weekDates();
      const start = dates[0].locale(this.activeLang()).format('YYYY/MM/DD');
      const end = dates[6].locale(this.activeLang()).format('YYYY/MM/DD');
      return `${start} – ${end}`;
    }

    const date = this.displayedDate();
    const monthName = this.monthName(date);
    const year = new Intl.NumberFormat(this.activeLang()).format(this.dateService.getYear(date));
    return `${monthName} ${year}`;
  });

  setView(view: CalendarView) {
    this.view.set(view);
  }

  movePeriod(direction: -1 | 1) {
    const date = this.displayedDate();
    if (this.view() === 'week') {
      this.pageDate.set(date.add(direction * 7, 'day'));
      return;
    }

    const yearStart = date.calendar('jalali').startOf('year');
    const ordinal = this.dateService.getDayOfYear(date);
    const monthIndex = ordinal > 360 ? 13 : Math.ceil(ordinal / 30);
    const nextMonth = monthIndex + direction;

    if (nextMonth < 1) {
      this.pageDate.set(yearStart.subtract(1, 'year').add(360, 'day'));
    } else if (nextMonth > 13) {
      this.pageDate.set(yearStart.add(1, 'year'));
    } else {
      this.pageDate.set(yearStart.add((nextMonth - 1) * 30, 'day'));
    }
  }

  goToToday() {
    this.pageDate.set(null);
    this.selected.set(null);
  }

  selectDate(date: Dayjs) {
    this.selected.set(date);
    this.pageDate.set(date);
  }

  isToday(date: Dayjs): boolean {
    return date.isSame(this.today(), 'day');
  }

  isSelected(date: Dayjs): boolean {
    return date.isSame(this.selectedDate(), 'day');
  }

  dayNumber(date: Dayjs): number {
    return this.dateService.getDayOfMonth(date);
  }

  dayName(date: Dayjs): string {
    return this.translate(this.dateService.dayKey(date));
  }

  weekdayName(key: string): string {
    return this.transloco.translate(`calendar.weekdays.${key}`, {}, this.activeLang());
  }

  translate(key: string): string {
    return this.transloco.translate(key, {}, this.activeLang());
  }

  selectedDateName(): string {
    const date = this.selectedDate();
    return `${this.monthName(date)} – ${this.dayName(date)}`;
  }

  private weekStartDay(): number {
    return this.activeLang() === 'fa' ? 6 : 1;
  }

  private monthName(date: Dayjs): string {
    return this.translate(this.dateService.monthKey(date));
  }
}
