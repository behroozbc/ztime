import { Dayjs } from 'dayjs';

export interface ZoroastrianMonthSegment {
  id: string;
  startDay: number;
  endDay: number;
  dates: Dayjs[];
}

export const ZOROASTRIAN_MONTH_RANGES = [
  { id: '1', startDay: 1, endDay: 7 },
  { id: '2', startDay: 8, endDay: 14 },
  { id: '3', startDay: 15, endDay: 22 },
  { id: '4', startDay: 23, endDay: 30 },
];
