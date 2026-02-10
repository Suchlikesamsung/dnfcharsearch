import dayjs, { Dayjs } from 'dayjs';
import minMax from 'dayjs/plugin/minMax';
dayjs.extend(minMax);

import { dnf } from '@/shared/api/dnf';
import type { TimelineEnvelope, TimelineEvent } from './timeline-types';
import { startOfDay, endOfDay } from './format-date';

async function fetchWindowAll(
  serverId: string,
  characterId: string,
  start: Dayjs,
  end: Dayjs,
  code?: string,
  nextCursor?: string,
  acc: TimelineEvent[] = []
) {
  const requestParams: Record<string, any> = {
    startDate: startOfDay(start),
    endDate: endOfDay(end),
    limit: 10,
  };
  if (code) requestParams.code = code;
  if (nextCursor) requestParams.next = nextCursor;

  const response = await dnf.get<TimelineEnvelope>(
    `/servers/${serverId}/characters/${characterId}/timeline`,
    { params: requestParams }
  );

  const timeline = response.data?.timeline;
  if (timeline?.rows?.length) acc.push(...timeline.rows);

  const next = timeline?.next ?? undefined;
  if (!next) return acc;

  return fetchWindowAll(serverId, characterId, start, end, code, next, acc);
}

export async function fetchTimelineLastDays(
  serverId: string,
  characterId: string,
  days = 100,
  code?: string
) {
  const now = dayjs();
  const cutoff = now.startOf('day').subtract(days - 1, 'day');

  let recentWindowStart = now.clone().subtract(89, 'day');
  if (recentWindowStart.isBefore(cutoff)) recentWindowStart = cutoff;
  const windowRanges: Array<{ start: Dayjs; end: Dayjs }> = [{ start: recentWindowStart, end: now }];

  const previousWindowEnd = recentWindowStart.subtract(1, 'day');
  if (previousWindowEnd.isSame(cutoff) || previousWindowEnd.isAfter(cutoff)) {
    windowRanges.unshift({ start: cutoff, end: previousWindowEnd });
  }

  const all: TimelineEvent[] = [];
  for (const range of windowRanges) {
    const part = await fetchWindowAll(serverId, characterId, range.start, range.end, code);
    all.push(...part);
  }

  all.sort((a, b) => b.date.localeCompare(a.date));
  return { rows: all, range: { start: cutoff, end: now } };
}