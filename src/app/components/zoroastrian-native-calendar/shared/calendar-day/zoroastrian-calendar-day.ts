import { Component, computed, inject, input, output } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { Dayjs } from 'dayjs';
import { ZoroastrianDayEvent, ZoroastrianDayEventInfo, zoroastrianEventTrackBy } from '../../../../Services/zoroastrian-day-event';
import { ZoroastrianDate } from '../../../../Services/zoroastrian-date';
import { DatejsPipe } from '../../../../pipes/persian-date/datejs-pipe';

@Component({
  selector: 'app-zoroastrian-calendar-day',
  imports: [DatejsPipe, TranslocoPipe],
  templateUrl: './zoroastrian-calendar-day.html',
  host: { class: 'block min-w-0' },
})
export class ZoroastrianCalendarDay {
  /** تاریخ زرتشتی/مدنی متناظر با این خانهٔ تقویم. */
  readonly date = input.required<Dayjs>();
  /** تاریخ امروز برای نمایش نشان روز جاری. */
  readonly today = input.required<Dayjs>();
  /** تاریخ انتخاب‌شده برای نمایش نشان انتخاب. */
  readonly selectedDate = input.required<Dayjs>();
  /** زبان نام روزها و برچسب‌های این خانه. */
  readonly activeLang = input.required<string>();
  /** با کلیک روی خانه، تاریخ آن را به کامپوننت والد اعلام می‌کند. */
  readonly dateSelected = output<Dayjs>();
  private readonly dateService = inject(ZoroastrianDate);
  private readonly dayEventService = inject(ZoroastrianDayEvent);
  private readonly transloco = inject(TranslocoService);
  readonly dayEvents = computed<ZoroastrianDayEventInfo[]>(() => {
    return this.dayEventService.getEvents(this.date());
  });

  isToday(): boolean {
    return this.date().isSame(this.today(), 'day');
  }

  isSelected(): boolean {
    return this.date().isSame(this.selectedDate(), 'day');
  }

  isRestDay(): boolean {
    return this.dateService.getDayOfYear(this.date()) <= 360
      && [1, 8, 15, 23].includes(this.dayNumber());
  }

  isSegmentStart(): boolean {
    return this.isRestDay();
  }

  isMonthStart(): boolean {
    return this.dayNumber() === 1;
  }

  dayNumber(): number {
    return this.dateService.getDayOfMonth(this.date());
  }


  dayName(): string {
    return this.dateService.dayKey(this.date());
  }

  /** کلید یکتا برای `track` در `@for` مناسبت‌ها. */
  readonly trackByEvent = zoroastrianEventTrackBy;

  dayAriaLabel(): string {
    const day = this.transloco.translate(this.dayName(), {}, this.activeLang());
    const events = this.dayEvents().map((event) =>
      this.transloco.translate(event.key, {}, this.activeLang()),
    );
    return events.length ? `${day}, ${events.join(', ')}` : day;
  }
  selectDate() {
    this.dateSelected.emit(this.date());
  }
}
