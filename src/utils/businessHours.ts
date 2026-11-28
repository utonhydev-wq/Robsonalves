import { useEffect, useState } from 'react';

export const BRASILIA_TIMEZONE = 'America/Sao_Paulo';

/**
 * Day index matching JS standard:
 * 0 = Domingo, 1 = Segunda-feira, 2 = Terça-feira, 3 = Quarta-feira,
 * 4 = Quinta-feira, 5 = Sexta-feira, 6 = Sábado
 */
export type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface ScheduleDay {
  dayIndex: DayIndex;
  label: string;
  shortName: string;
  hoursLabel: string;
  isOpenDay: boolean;
  openHour: number | null;
  closeHour: number | null;
}

export const WEEKLY_SCHEDULE: readonly ScheduleDay[] = [
  {
    dayIndex: 1,
    label: 'Segunda-feira',
    shortName: 'segunda-feira',
    hoursLabel: 'Fechado',
    isOpenDay: false,
    openHour: null,
    closeHour: null,
  },
  {
    dayIndex: 2,
    label: 'Terça-feira',
    shortName: 'terça-feira',
    hoursLabel: 'Fechado',
    isOpenDay: false,
    openHour: null,
    closeHour: null,
  },
  {
    dayIndex: 3,
    label: 'Quarta-feira',
    shortName: 'quarta-feira',
    hoursLabel: 'Fechado',
    isOpenDay: false,
    openHour: null,
    closeHour: null,
  },
  {
    dayIndex: 4,
    label: 'Quinta-feira',
    shortName: 'quinta-feira',
    hoursLabel: '18h às 00h',
    isOpenDay: true,
    openHour: 18,
    closeHour: 24,
  },
  {
    dayIndex: 5,
    label: 'Sexta-feira',
    shortName: 'sexta-feira',
    hoursLabel: '18h às 00h',
    isOpenDay: true,
    openHour: 18,
    closeHour: 24,
  },
  {
    dayIndex: 6,
    label: 'Sábado',
    shortName: 'sábado',
    hoursLabel: '18h às 00h',
    isOpenDay: true,
    openHour: 18,
    closeHour: 24,
  },
  {
    dayIndex: 0,
    label: 'Domingo',
    shortName: 'domingo',
    hoursLabel: '18h às 00h',
    isOpenDay: true,
    openHour: 18,
    closeHour: 24,
  },
] as const;

const WEEKDAY_MAP: Record<string, DayIndex> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const DAY_NAME_LOWER: Record<DayIndex, string> = {
  0: 'domingo',
  1: 'segunda-feira',
  2: 'terça-feira',
  3: 'quarta-feira',
  4: 'quinta-feira',
  5: 'sexta-feira',
  6: 'sábado',
};

const OPEN_DAYS = new Set<DayIndex>([4, 5, 6, 0]);

export interface BrasiliaDateTimeParts {
  dayIndex: DayIndex;
  hour: number;
  minute: number;
  second: number;
  formattedTime: string;
  dayName: string;
}

export interface BusinessStatus {
  isOpen: boolean;
  headline: 'ABERTO AGORA' | 'FECHADO AGORA';
  subtext: string;
  currentDayIndex: DayIndex;
  formattedTime: string;
  dayName: string;
}

const brasiliaPartsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: BRASILIA_TIMEZONE,
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

/**
 * Extracts exact weekday, hour, minute and second in America/Sao_Paulo timezone
 * using Intl.DateTimeFormat, independent of the visitor's device clock timezone.
 */
export function getBrasiliaDateTimeParts(date: Date = new Date()): BrasiliaDateTimeParts {
  const parts = brasiliaPartsFormatter.formatToParts(date);
  let weekdayRaw = 'Sun';
  let hourRaw = '00';
  let minuteRaw = '00';
  let secondRaw = '00';

  for (const part of parts) {
    if (part.type === 'weekday') weekdayRaw = part.value;
    if (part.type === 'hour') hourRaw = part.value;
    if (part.type === 'minute') minuteRaw = part.value;
    if (part.type === 'second') secondRaw = part.value;
  }

  const dayIndex: DayIndex = WEEKDAY_MAP[weekdayRaw] ?? 0;
  // Normalize 24 -> 0 in case any older runtime emits '24' for midnight
  const hour = Number.parseInt(hourRaw, 10) % 24;
  const minute = Number.parseInt(minuteRaw, 10);
  const second = Number.parseInt(secondRaw, 10);

  const hh = String(hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');

  return {
    dayIndex,
    hour,
    minute,
    second,
    formattedTime: `${hh}:${mm}`,
    dayName: DAY_NAME_LOWER[dayIndex],
  };
}

/**
 * Evaluates whether Robson Alves – Cocktails & Drinks is currently open
 * based on official Brasília time (America/Sao_Paulo).
 *
 * Rules:
 * - Mon, Tue, Wed: Closed all day.
 * - Thu, Fri, Sat, Sun: Open 18:00 to 23:59 (at 00:00 it is closed).
 */
export function evaluateBusinessStatus(date: Date = new Date()): BusinessStatus {
  const { dayIndex, hour, formattedTime, dayName } = getBrasiliaDateTimeParts(date);

  const isTodayOpenDay = OPEN_DAYS.has(dayIndex);
  const isOpen = isTodayOpenDay && hour >= 18 && hour <= 23;

  if (isOpen) {
    return {
      isOpen: true,
      headline: 'ABERTO AGORA',
      subtext: 'Estamos esperando por você!',
      currentDayIndex: dayIndex,
      formattedTime,
      dayName,
    };
  }

  // Closed right now — determine the next opening day & hour
  let subtext: string;
  if (isTodayOpenDay && hour < 18) {
    // Opens later today at 18h (e.g., Thursday 17:00 or Saturday 00:00)
    subtext = `Voltamos hoje (${dayName}) às 18h.`;
  } else {
    // Find the next open day in the week (Mon/Tue/Wed -> Thursday at 18h)
    let nextDay = ((dayIndex + 1) % 7) as DayIndex;
    while (!OPEN_DAYS.has(nextDay)) {
      nextDay = ((nextDay + 1) % 7) as DayIndex;
    }
    subtext = `Voltamos ${DAY_NAME_LOWER[nextDay]} às 18h.`;
  }

  return {
    isOpen: false,
    headline: 'FECHADO AGORA',
    subtext,
    currentDayIndex: dayIndex,
    formattedTime,
    dayName,
  };
}

/**
 * React hook that keeps the Brasília open/closed status automatically updated
 * at every minute boundary, across midnight/day transitions, and on tab focus.
 */
export function useBusinessStatus(): BusinessStatus {
  const [status, setStatus] = useState<BusinessStatus>(() => evaluateBusinessStatus(new Date()));

  useEffect(() => {
    let minuteIntervalId: number | undefined;
    let initialTimeoutId: number | undefined;

    const refresh = () => {
      setStatus(evaluateBusinessStatus(new Date()));
    };

    // Align updates precisely to the start of the next minute
    const now = new Date();
    const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;

    initialTimeoutId = window.setTimeout(() => {
      refresh();
      minuteIntervalId = window.setInterval(refresh, 60_000);
    }, Math.max(250, msUntilNextMinute));

    // Also update immediately when the visitor returns to the tab
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refresh();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', refresh);

    return () => {
      if (initialTimeoutId !== undefined) window.clearTimeout(initialTimeoutId);
      if (minuteIntervalId !== undefined) window.clearInterval(minuteIntervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  return status;
}
