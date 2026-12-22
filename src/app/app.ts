import { CommonModule } from '@angular/common';
import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ZoroastrianYearPipe } from './pipes/zoroastrian-year/zoroastrian-year-pipe';
import { ZoroastrianMonthPipe } from './pipes/zoroastrian-month/zoroastrian-month-pipe';
import { ZoroastrianDayPipe } from './pipes/zoroastrian-day/zoroastrian-day-pipe';
import dayjs, { Dayjs } from 'dayjs';
import { DatejsPipe } from './pipes/persian-date/datejs-pipe';
import { ZoroastrianDate } from './Services/zoroastrian-date';
import { ZoroastrianDayEvent, ZoroastrianDayEventInfo } from './Services/zoroastrian-day-event';
interface Day {
  number: number;
  isWeekend: boolean;
}
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, TranslocoModule, ZoroastrianYearPipe, ZoroastrianMonthPipe, ZoroastrianDayPipe, DatejsPipe,],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css'
})
export class App {
  private zoroastrianDate = inject(ZoroastrianDate);
  private zoroastrianDayEvent = inject(ZoroastrianDayEvent);
  private transloco = inject(TranslocoService);
  today: Dayjs = dayjs();
  /** رویدادهای روز زرتشتیِ امروز به زبان فعال (مثل «نبر») */
  dayEvents: ZoroastrianDayEventInfo[];
  /**
   *
   */
  yearProgressed = 0;
  activeLang = this.transloco.getActiveLang();
  constructor () {
    this.yearProgressed = this.zoroastrianDate.getProgessedDays(this.today);
    this.dayEvents = this.zoroastrianDayEvent.getEvents(this.today, this.activeLang);
    this.applyDirection(this.activeLang);
  }

  setLang(lang: string) {
    this.transloco.setActiveLang(lang);
    this.activeLang = lang;
    this.dayEvents = this.zoroastrianDayEvent.getEvents(this.today, lang);
    this.applyDirection(lang);
  }

  private applyDirection(lang: string) {
    const dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
  }
}
