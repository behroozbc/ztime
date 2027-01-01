import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { TranslocoModule } from '@jsverse/transloco';
import { Dayjs } from 'dayjs';
import { ZoroastrianDayEventInfo, zoroastrianEventTrackBy } from '../../Services/zoroastrian-day-event';
import { ZoroastrianDayPipe } from '../../pipes/zoroastrian-day/zoroastrian-day-pipe';
import { ZoroastrianMonthPipe } from '../../pipes/zoroastrian-month/zoroastrian-month-pipe';
import { ZoroastrianYearPipe } from '../../pipes/zoroastrian-year/zoroastrian-year-pipe';

@Component({
  selector: 'app-zoroastrian-date-card',
  imports: [
    MatCardModule,
    TranslocoModule,
    ZoroastrianYearPipe,
    ZoroastrianMonthPipe,
    ZoroastrianDayPipe,
  ],
  templateUrl: './zoroastrian-date-card.html',
  styleUrl: './zoroastrian-date-card.css',
})
export class ZoroastrianDateCard {
  readonly today = input.required<Dayjs>();
  readonly activeLang = input.required<string>();
  readonly dayEvents = input.required<readonly ZoroastrianDayEventInfo[]>();
  /** کلید یکتا برای `track` در `@for` مناسبت‌ها. */
  readonly trackByEvent = zoroastrianEventTrackBy;
}
