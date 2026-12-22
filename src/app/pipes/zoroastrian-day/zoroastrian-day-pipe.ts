import { inject, Pipe, PipeTransform } from '@angular/core';
import { ZoroastrianDate } from '../../Services/zoroastrian-date';
import { Dayjs } from 'dayjs';

@Pipe({
  name: 'zoroastrianDay',
  pure: false,
})
export class ZoroastrianDayPipe implements PipeTransform {
  private zoroastrianDate = inject(ZoroastrianDate);
  transform(value?: Dayjs, format: string = "full", lang?: string): string | number {
    if (!value) {
      return '—';
    }



    if (format === "numberic") {
      return this.zoroastrianDate.getDayOfMonth(value);
    }

    return this.zoroastrianDate.getDayName(value, lang);
  }

}
