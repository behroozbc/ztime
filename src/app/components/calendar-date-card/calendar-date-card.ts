import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-calendar-date-card',
  imports: [MatCardModule],
  templateUrl: './calendar-date-card.html',
})
export class CalendarDateCard {
  readonly heading = input.required<string>();
  readonly symbol = input.required<string>();
  readonly value = input.required<string>();
  readonly detail = input.required<string>();
  readonly valueDirection = input<'ltr' | 'rtl' | 'auto'>('auto');
  readonly detailDirection = input<'ltr' | 'rtl' | 'auto'>('auto');
}
