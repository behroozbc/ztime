import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-year-progress-card',
  imports: [MatCardModule, MatProgressBarModule, TranslocoModule],
  templateUrl: './year-progress-card.html',
  styleUrl: './year-progress-card.css',
})
export class YearProgressCard {
  readonly progress = input.required<number>();
}
