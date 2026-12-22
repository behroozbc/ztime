import { inject, Pipe, PipeTransform } from '@angular/core';
import { ZoroastrianDate } from '../../Services/zoroastrian-date';
import { Dayjs } from 'dayjs';

@Pipe({
  name: 'zoroastrianMonth',
  pure: false,
})
export class ZoroastrianMonthPipe implements PipeTransform {
  private zoroastrianDate = inject(ZoroastrianDate);
  transform(value: Dayjs, format: string = "full", lang?: string): string | number {
    if (format === "numberic")
      return this.zoroastrianDate.getMonth(value);

    return this.zoroastrianDate.getMonthName(value, lang);
  }

}
