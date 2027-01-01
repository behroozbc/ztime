import { Component, computed, inject, input, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Dayjs } from 'dayjs';
import { ZoroastrianDayEvent, zoroastrianEventTrackBy } from '../../Services/zoroastrian-day-event';
import { ZoroastrianDate } from '../../Services/zoroastrian-date';
import { DatejsPipe } from '../../pipes/persian-date/datejs-pipe';
import { ZoroastrianMonthCalendar } from './zoroastrian-month-calendar/zoroastrian-month-calendar';
import { ZoroastrianSegmentCalendar } from './zoroastrian-segment-calendar/zoroastrian-segment-calendar';

type CalendarView = 'month' | 'segment';

@Component({
  selector: 'app-zoroastrian-native-calendar',
  imports: [DatejsPipe, TranslocoPipe, ZoroastrianMonthCalendar, ZoroastrianSegmentCalendar],
  templateUrl: './zoroastrian-native-calendar.html',
  styleUrl: './zoroastrian-native-calendar.css',
})
export class ZoroastrianNativeCalendar {
  /** تاریخ امروز که از کامپوننت بالادستی دریافت می‌شود. */
  readonly today = input.required<Dayjs>();
  /** زبان فعال برنامه که برای ترجمه و جهت چیدمان استفاده می‌شود. */
  readonly activeLang = input.required<string>();
  readonly view = signal<CalendarView>('month');
  private readonly pageDate = signal<Dayjs | null>(null);
  private readonly selected = signal<Dayjs | null>(null);
  private readonly dateService = inject(ZoroastrianDate);
  private readonly dayEventService = inject(ZoroastrianDayEvent);

  readonly displayedDate = computed(() => this.pageDate() ?? this.selected() ?? this.today());
  readonly selectedDate = computed(() => this.selected() ?? this.today());
  readonly selectedDateEvents = computed(() => {
    return this.dayEventService.getEvents(this.selectedDate());
  });

  setView(view: CalendarView) {
    this.view.set(view);
  }

  setPeriod(date: Dayjs) {
    this.pageDate.set(date);
  }

  selectDate(date: Dayjs) {
    this.selected.set(date);
    this.pageDate.set(date);
  }

  goToToday() {
    this.pageDate.set(null);
    this.selected.set(null);
  }

  monthKey(date: Dayjs): string {
    return this.dateService.monthKey(date);
  }

  dayKey(date: Dayjs): string {
    return this.dateService.dayKey(date);
  }

  /** کلید یکتا برای `track` در `@for` مناسبت‌ها. */
  readonly trackByEvent = zoroastrianEventTrackBy;
}
