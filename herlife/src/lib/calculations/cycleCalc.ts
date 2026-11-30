import {
  startOfMonth, endOfMonth, eachDayOfInterval, format, isSameDay,
  isToday, startOfWeek, endOfWeek, addDays, isBefore, isAfter,
  differenceInDays, addMonths, subMonths, parseISO
} from 'date-fns';
import type { MenstrualCycle, CyclePrediction } from '@/types/common';

// ─── Cycle length calculation ───────────────────────────────────────────────
export function calculateAverageCycleLength(cycles: MenstrualCycle[]): number {
  if (cycles.length < 2) return 28;
  const lengths = cycles
    .slice(0, -1)
    .map((c, i) => differenceInDays(parseISO(cycles[i + 1].start_date), parseISO(c.start_date)))
    .filter(l => l > 10 && l < 90);
  if (lengths.length === 0) return 28;
  return Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length);
}

export function calculateAveragePeriodDuration(cycles: MenstrualCycle[]): number {
  const withDuration = cycles.filter(c => c.period_duration && c.period_duration > 0);
  if (withDuration.length === 0) return 5;
  return Math.round(
    withDuration.reduce((sum, c) => sum + (c.period_duration ?? 5), 0) / withDuration.length
  );
}

// ─── Prediction ──────────────────────────────────────────────────────────────
export function predictNextCycle(
  cycles: MenstrualCycle[],
  avgCycleLength?: number,
  avgPeriodDuration?: number,
): CyclePrediction | null {
  if (cycles.length === 0) return null;

  const sorted = [...cycles].sort((a, b) =>
    parseISO(b.start_date).getTime() - parseISO(a.start_date).getTime()
  );
  const latest = sorted[0];
  const cycleLen = avgCycleLength ?? calculateAverageCycleLength(cycles);
  const periodLen = avgPeriodDuration ?? calculateAveragePeriodDuration(cycles);

  const predictedStart = addDays(parseISO(latest.start_date), cycleLen);
  const predictedEnd = addDays(predictedStart, periodLen - 1);
  // Fertile window ~ day 11-17 of cycle (from predicted start)
  const fertileStart = addDays(predictedStart, -17);
  const fertileEnd = addDays(predictedStart, -11);

  const confidence = cycles.length >= 3 ? (cycles.length >= 6 ? 0.85 : 0.65) : 0.4;

  return {
    id: crypto.randomUUID(),
    user_id: latest.user_id,
    predicted_start: format(predictedStart, 'yyyy-MM-dd'),
    predicted_end: format(predictedEnd, 'yyyy-MM-dd'),
    predicted_fertile_start: format(fertileStart, 'yyyy-MM-dd'),
    predicted_fertile_end: format(fertileEnd, 'yyyy-MM-dd'),
    confidence,
    calculated_at: new Date().toISOString(),
  };
}

// ─── Cycle phase ─────────────────────────────────────────────────────────────
export type CyclePhase = 'menstruation' | 'follicular' | 'ovulation' | 'luteal';

export function getCurrentCyclePhase(cycleDay: number, cycleLength = 28): CyclePhase {
  if (cycleDay <= 5) return 'menstruation';
  if (cycleDay <= Math.round(cycleLength * 0.43)) return 'follicular';
  if (cycleDay <= Math.round(cycleLength * 0.57)) return 'ovulation';
  return 'luteal';
}

export const phaseInfo: Record<CyclePhase, { label: string; emoji: string; description: string; color: string }> = {
  menstruation: {
    label: 'Menstruation',
    emoji: '🌙',
    description: 'Your period is here. Rest, stay warm, and be gentle with yourself.',
    color: '#D84080',
  },
  follicular: {
    label: 'Follicular',
    emoji: '🌱',
    description: 'Energy rising. Great time for new projects and social activities.',
    color: '#B23C59',
  },
  ovulation: {
    label: 'Ovulation',
    emoji: '✨',
    description: 'Peak energy and mood. You may feel most social and confident now.',
    color: '#F070A8',
  },
  luteal: {
    label: 'Luteal',
    emoji: '🌸',
    description: 'Winding down. Some may notice PMS symptoms. Self-care is key.',
    color: '#B175A5',
  },
};

// ─── Calendar helpers ─────────────────────────────────────────────────────────
export interface CalendarDay {
  date: Date;
  isPeriod: boolean;
  isPredictedPeriod: boolean;
  isFertile: boolean;
  isToday: boolean;
  hasSymptoms: boolean;
  isCurrentMonth: boolean;
}

export function buildCalendarMonth(
  viewDate: Date,
  periodDays: Set<string>,
  prediction: CyclePrediction | null,
  symptomDays: Set<string>,
): CalendarDay[] {
  const start = startOfWeek(startOfMonth(viewDate), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(viewDate), { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start, end });

  const predStart = prediction ? parseISO(prediction.predicted_start) : null;
  const predEnd = prediction ? parseISO(prediction.predicted_end) : null;
  const fertStart = prediction?.predicted_fertile_start ? parseISO(prediction.predicted_fertile_start) : null;
  const fertEnd = prediction?.predicted_fertile_end ? parseISO(prediction.predicted_fertile_end) : null;

  return days.map(date => {
    const key = format(date, 'yyyy-MM-dd');
    const isPredictedPeriod = !periodDays.has(key) && predStart && predEnd
      ? (isSameDay(date, predStart) || (isAfter(date, predStart) && isBefore(date, predEnd)) || isSameDay(date, predEnd))
      : false;
    const isFertile = fertStart && fertEnd
      ? (isSameDay(date, fertStart) || (isAfter(date, fertStart) && isBefore(date, fertEnd)) || isSameDay(date, fertEnd))
      : false;

    return {
      date,
      isPeriod: periodDays.has(key),
      isPredictedPeriod: !!isPredictedPeriod,
      isFertile: !!isFertile,
      isToday: isToday(date),
      hasSymptoms: symptomDays.has(key),
      isCurrentMonth: date.getMonth() === viewDate.getMonth(),
    };
  });
}
