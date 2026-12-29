import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ZoroastrianDate } from '../../Services/zoroastrian-date';
import { Dayjs } from 'dayjs';

@Pipe({
  name: 'zoroastrianDay',
  pure: false,
})
export class ZoroastrianDayPipe implements PipeTransform {
  private zoroastrianDate = inject(ZoroastrianDate);
  private transloco = inject(TranslocoService, { optional: true });
  transform(value?: Dayjs, format: string = "full", lang?: string): string | number {
    if (!value) {
      return '—';
    }

    if (format === "numberic") {
      return this.zoroastrianDate.getDayOfMonth(value);
    }

    const key = this.zoroastrianDate.dayKey(value);
    return this.transloco?.translate(key, {}, lang) ?? key;
  }

}
