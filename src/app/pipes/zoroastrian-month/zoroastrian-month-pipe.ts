import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { ZoroastrianDate } from '../../Services/zoroastrian-date';
import { Dayjs } from 'dayjs';

@Pipe({
  name: 'zoroastrianMonth',
  pure: false,
})
export class ZoroastrianMonthPipe implements PipeTransform {
  private zoroastrianDate = inject(ZoroastrianDate);
  private transloco = inject(TranslocoService, { optional: true });
  transform(value: Dayjs, format: string = "full", lang?: string): string | number {
    if (format === "numberic")
      return this.zoroastrianDate.getMonth(value);

    const key = this.zoroastrianDate.monthKey(value);
    return this.transloco?.translate(key, {}, lang) ?? key;
  }

}
