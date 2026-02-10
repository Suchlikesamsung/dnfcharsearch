import dayjs, { Dayjs } from 'dayjs';
export function startOfDay(day: Dayjs) {
  return day.startOf('day').format('YYYYMMDD[T]HHmm');
}

export function endOfDay(day: Dayjs) {
  const now = dayjs();
  const isToday = day.isSame(now, 'day');
  if (isToday) {
    return now.format('YYYYMMDD[T]HHmm');
  }

  return day.endOf('day').format('YYYYMMDD[T]HHmm');
}
