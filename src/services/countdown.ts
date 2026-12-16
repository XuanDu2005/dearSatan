import { differenceInSeconds, isSameDay, startOfDay } from 'date-fns';
import type { CountdownTime } from '../types/letter';

/**
 * Returns the next target Christmas midnight Date relative to `now`.
 * If `now` is after December 25 (e.g., Dec 26–31), targets December 25 of the following year.
 */
export function getNextChristmasTarget(now: Date): { target: Date; isChristmasDay: boolean } {
  const currentYear = now.getFullYear();
  const christmasThisYear = new Date(currentYear, 11, 25, 0, 0, 0, 0);

  if (isSameDay(startOfDay(now), christmasThisYear)) {
    return {
      target: new Date(currentYear + 1, 11, 25, 0, 0, 0, 0),
      isChristmasDay: true,
    };
  }

  if (now.getTime() > christmasThisYear.getTime()) {
    return {
      target: new Date(currentYear + 1, 11, 25, 0, 0, 0, 0),
      isChristmasDay: false,
    };
  }

  return {
    target: christmasThisYear,
    isChristmasDay: false,
  };
}

/**
 * Computes days, hours, minutes, and seconds remaining until Christmas.
 */
export function calculateChristmasCountdown(now: Date = new Date()): CountdownTime {
  const { target, isChristmasDay } = getNextChristmasTarget(now);

  if (isChristmasDay) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      targetYear: now.getFullYear(),
      isChristmasDay: true,
    };
  }

  const totalSeconds = Math.max(0, differenceInSeconds(target, now));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    targetYear: target.getFullYear(),
    isChristmasDay: false,
  };
}
