import type { TimelineEvent } from './timeline-types';
import { TIMELINE_CODE_MAP } from './code-map';

function formatDateYYYYMMDD(dateTimeString: string) {
  return dateTimeString?.slice(0, 10) ?? '';
}

export type DailyCodeStat = {
  date: string;
  code: string;
  codeName?: string;
  count: number;
};

export function aggregateByDateAndCode(events: TimelineEvent[]): DailyCodeStat[] {
  const dateCodeToStatMap = new Map<string, DailyCodeStat>();

  for (const event of events) {
    const date = formatDateYYYYMMDD(event.date);
    const code = String(event.code);
    const mapKey = `${date}__${code}`;

    const codeName = event.name || TIMELINE_CODE_MAP[code];

    const existing = dateCodeToStatMap.get(mapKey);
    if (existing) {
      existing.count += 1;
    } else {
      dateCodeToStatMap.set(mapKey, { date, code, codeName, count: 1 });
    }
  }

  const dailyStats = [...dateCodeToStatMap.values()];
  dailyStats.sort((a, b) => b.date.localeCompare(a.date) || a.code.localeCompare(b.code));
  return dailyStats;
}

export type CodeTotal = { code: string; codeName?: string; count: number };

export function aggregateByCodeTotal(events: TimelineEvent[]): CodeTotal[] {
  const codeToTotalMap = new Map<string, CodeTotal>();
  for (const event of events) {
    const code = String(event.code);
    const codeName = event.name || TIMELINE_CODE_MAP[code];
    const existingTotal = codeToTotalMap.get(code);
    if (existingTotal) existingTotal.count += 1;
    else codeToTotalMap.set(code, { code, codeName, count: 1 });
  }
  const totals = [...codeToTotalMap.values()];
  totals.sort((a, b) => b.count - a.count || a.code.localeCompare(b.code));
  return totals;
}
