import { Component, inject, ChangeDetectionStrategy, DestroyRef, signal } from '@angular/core';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';
import dayjs, { Dayjs } from 'dayjs';
import { DatejsPipe } from './pipes/persian-date/datejs-pipe';
import { ZoroastrianDate } from './Services/zoroastrian-date';
import { ZoroastrianDayEvent, ZoroastrianDayEventInfo } from './Services/zoroastrian-day-event';
import { CalendarHeader } from './components/calendar-header/calendar-header';
import { ZoroastrianDateCard } from './components/zoroastrian-date-card/zoroastrian-date-card';
import { CalendarDateCard } from './components/calendar-date-card/calendar-date-card';
import { YearProgressCard } from './components/year-progress-card/year-progress-card';
import { ZoroastrianNativeCalendar } from './components/zoroastrian-native-calendar/zoroastrian-native-calendar';
@Component({
  selector: 'app-root',
  imports: [
    TranslocoModule,
    CalendarHeader,
    ZoroastrianDateCard,
    CalendarDateCard,
    YearProgressCard,
    ZoroastrianNativeCalendar,
    DatejsPipe,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class App {
  private zoroastrianDate = inject(ZoroastrianDate);
  private zoroastrianDayEvent = inject(ZoroastrianDayEvent);
  private transloco = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);
  private readonly themeStorageKey = 'ztime-theme';
  today: Dayjs = dayjs();
  /** رویدادهای روز زرتشتیِ امروز به زبان فعال (مثل «نبر») */
  dayEvents: ZoroastrianDayEventInfo[] = [];
  /**
   *
   */
  yearProgressed = 0;
  activeLang = this.transloco.getActiveLang();
  darkMode = signal(localStorage.getItem(this.themeStorageKey) === 'dark');

  constructor () {
    this.yearProgressed = this.zoroastrianDate.getProgessedDays(this.today);
    this.transloco.langChanges$
      .pipe(
        switchMap((lang) =>
          this.transloco.load(lang).pipe(map(() => lang)),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((lang) => {
        this.activeLang = lang;
        this.dayEvents = this.zoroastrianDayEvent.getEvents(this.today);
        this.applyDirection(lang);
        document.title = this.transloco.translate('title', {}, lang);
      });
  }

  setLang(lang: string) {
    this.transloco.setActiveLang(lang);
  }

  toggleTheme() {
    const nextDarkMode = !this.darkMode();
    localStorage.setItem(this.themeStorageKey, nextDarkMode ? 'dark' : 'light');
    this.darkMode.set(nextDarkMode);
  }

  private applyDirection(lang: string) {
    const dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
  }
}
