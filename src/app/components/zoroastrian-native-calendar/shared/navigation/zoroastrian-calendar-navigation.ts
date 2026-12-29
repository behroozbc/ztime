import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-zoroastrian-calendar-navigation',
  imports: [TranslocoPipe],
  templateUrl: './zoroastrian-calendar-navigation.html',
  styleUrl: './zoroastrian-calendar-navigation.css',
})
export class ZoroastrianCalendarNavigation {
  /** عنوان بازهٔ فعلی که بین دکمه‌های جابه‌جایی نمایش داده می‌شود. */
  readonly heading = input.required<string>();
  /** زبان فعال برای متن و جهت نوار ناوبری. */
  readonly activeLang = input.required<string>();
  /** کاربر بازهٔ قبلی را درخواست کرده است. */
  readonly previous = output<void>();
  /** کاربر بازهٔ بعدی را درخواست کرده است. */
  readonly next = output<void>();
  /** کاربر بازگشت به امروز را درخواست کرده است. */
  readonly today = output<void>();
}
