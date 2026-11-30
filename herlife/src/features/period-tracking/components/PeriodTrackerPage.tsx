import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus, Info } from 'lucide-react';
import { format, addMonths, subMonths, isSameDay } from 'date-fns';
import { GlassCard } from '@/components/glass/GlassCard';
import { GlassButton } from '@/components/glass/GlassButton';
import { GlassBottomSheet } from '@/components/glass/GlassBottomSheet';
import { LiquidProgress } from '@/components/glass/LiquidProgress';
import { LunaMascot } from '@/components/mascot/LunaMascot';
import {
  buildCalendarMonth, predictNextCycle, getCurrentCyclePhase, phaseInfo,
  calculateAverageCycleLength, calculateAveragePeriodDuration,
  type CalendarDay
} from '@/lib/calculations/cycleCalc';
import type { MenstrualCycle, PeriodLog } from '@/types/common';
import { LogPeriodSheet } from './LogPeriodSheet';
import { SymptomGuide } from './SymptomGuide';

// --- Sample data for development ---
const SAMPLE_CYCLES: MenstrualCycle[] = [
  { id: '1', user_id: 'u1', start_date: '2026-10-02', end_date: '2026-10-06', cycle_length: 28, period_duration: 5, regularity: 'regular', created_at: '' },
  { id: '2', user_id: 'u1', start_date: '2026-10-30', end_date: '2026-11-03', cycle_length: 28, period_duration: 5, regularity: 'regular', created_at: '' },
];

const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function CalendarDayCell({ day }: { day: CalendarDay }) {
  const { date, isPeriod, isPredictedPeriod, isFertile, isToday: isT, hasSymptoms, isCurrentMonth } = day;
  const dayNum = format(date, 'd');

  let cellClass = 'w-10 h-10 mx-auto flex flex-col items-center justify-center rounded-full text-sm font-body relative cursor-pointer transition-all';

  if (!isCurrentMonth) {
    return <div className={`${cellClass} opacity-25 text-muted-mauve`}><span>{dayNum}</span></div>;
  }
  if (isPeriod) {
    cellClass += ' calendar-cell-period font-semibold';
  } else if (isPredictedPeriod) {
    cellClass += ' calendar-cell-predicted';
  } else if (isFertile) {
    cellClass += ' calendar-cell-fertile';
  } else if (isT) {
    cellClass += ' calendar-cell-today text-dark-peony';
  } else {
    cellClass += ' text-dark-peony hover:bg-petal-blush/50';
  }

  return (
    <div className={cellClass}>
      <span>{dayNum}</span>
      {hasSymptoms && !isPeriod && (
        <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-hot-pink" />
      )}
    </div>
  );
}

export function PeriodTrackerPage() {
  const [viewDate, setViewDate] = useState(new Date());
  const [logSheetOpen, setLogSheetOpen] = useState(false);
  const [infoSheetOpen, setInfoSheetOpen] = useState(false);
  const [cycles] = useState<MenstrualCycle[]>(SAMPLE_CYCLES);

  const avgCycle = useMemo(() => calculateAverageCycleLength(cycles), [cycles]);
  const avgDuration = useMemo(() => calculateAveragePeriodDuration(cycles), [cycles]);
  const prediction = useMemo(() => predictNextCycle(cycles, avgCycle, avgDuration), [cycles, avgCycle, avgDuration]);

  // Build sets of period days and symptom days
  const periodDaySet = useMemo(() => {
    const s = new Set<string>();
    cycles.forEach(c => {
      if (c.start_date && c.end_date) {
        let d = new Date(c.start_date);
        const end = new Date(c.end_date);
        while (d <= end) {
          s.add(format(d, 'yyyy-MM-dd'));
          d = new Date(d.getTime() + 86400000);
        }
      }
    });
    return s;
  }, [cycles]);

  const calendarDays = useMemo(() =>
    buildCalendarMonth(viewDate, periodDaySet, prediction, new Set()),
    [viewDate, periodDaySet, prediction]
  );

  // Current cycle day
  const lastCycleStart = cycles.length > 0
    ? new Date(cycles[cycles.length - 1].start_date)
    : null;
  const cycleDay = lastCycleStart
    ? Math.floor((new Date().getTime() - lastCycleStart.getTime()) / 86400000) + 1
    : null;
  const phase = cycleDay ? getCurrentCyclePhase(cycleDay, avgCycle) : null;
  const phaseData = phase ? phaseInfo[phase] : null;
  const cycleProgress = cycleDay ? Math.min(100, (cycleDay / avgCycle) * 100) : 0;

  const daysUntilNext = prediction
    ? Math.max(0, Math.ceil((new Date(prediction.predicted_start).getTime() - new Date().getTime()) / 86400000))
    : null;

  return (
    <div className="min-h-dvh bg-petal-white">
      <div className="pt-20 pb-6 px-4 max-w-xl mx-auto flex flex-col gap-5">

        {/* Overview card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <GlassCard padding="p-5" className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 opacity-15 blur-2xl rounded-full gradient-blush pointer-events-none" />

            <div className="flex items-start gap-4 relative z-10">
              <LunaMascot expression={phase === 'menstruation' ? 'encourage' : 'idle'} size={80} />
              <div className="flex-1">
                {phaseData && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{phaseData.emoji}</span>
                    <span className="font-heading font-600 text-sm text-dark-peony">{phaseData.label} Phase</span>
                  </div>
                )}
                <p className="font-body text-xs text-muted-mauve leading-relaxed mb-3">
                  {phaseData?.description}
                </p>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { label: 'Cycle Day', value: cycleDay?.toString() ?? '—' },
                    { label: 'Next Period', value: daysUntilNext !== null ? `${daysUntilNext}d` : '—' },
                    { label: 'Avg Cycle', value: `${avgCycle}d` },
                  ].map(stat => (
                    <div key={stat.label} className="flex flex-col items-center text-center p-2 rounded-xl bg-petal-blush/40">
                      <span className="font-heading font-700 text-base text-dark-peony">{stat.value}</span>
                      <span className="font-body text-[10px] text-muted-mauve leading-tight mt-0.5">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <LiquidProgress value={cycleProgress} label="Cycle progress" showPercent height={6} />
              </div>
            </div>

            {/* Confidence disclaimer */}
            {prediction && (
              <div className="mt-3 flex items-start gap-2 p-2.5 rounded-xl bg-petal-blush/40">
                <Info size={13} className="text-muted-mauve flex-shrink-0 mt-0.5" />
                <p className="font-body text-[11px] text-muted-mauve leading-relaxed">
                  Predictions are estimates based on your logged history ({Math.round(prediction.confidence * 100)}% confidence) and are not medical advice. Cycles naturally vary.
                </p>
              </div>
            )}
          </GlassCard>
        </motion.div>

        {/* Calendar */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
          <GlassCard padding="p-4">
            {/* Month navigation */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setViewDate(d => subMonths(d, 1))}
                className="p-2 rounded-full hover:bg-petal-blush/60 text-muted-mauve transition-colors"
                aria-label="Previous month"
              >
                <ChevronLeft size={18} />
              </button>
              <h3 className="font-heading font-600 text-base text-dark-peony">
                {format(viewDate, 'MMMM yyyy')}
              </h3>
              <button
                onClick={() => setViewDate(d => addMonths(d, 1))}
                className="p-2 rounded-full hover:bg-petal-blush/60 text-muted-mauve transition-colors"
                aria-label="Next month"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 mb-2">
              {DAYS_OF_WEEK.map(d => (
                <div key={d} className="text-center font-body text-[11px] font-medium text-muted-mauve py-1">{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-y-1">
              {calendarDays.map((day, i) => (
                <CalendarDayCell key={i} day={day} />
              ))}
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3 pt-3 border-t border-petal-blush/30">
              {[
                { label: 'Period', style: 'w-3 h-3 rounded-full gradient-peony' },
                { label: 'Predicted', style: 'w-3 h-3 rounded-full border-2 border-dashed border-vivid-peony/70' },
                { label: 'Fertile', style: 'w-3 h-3 rounded-full bg-muted-mauve/40' },
                { label: 'Symptoms', style: 'w-2 h-2 rounded-full bg-hot-pink mt-0.5' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className={l.style} />
                  <span className="font-body text-[11px] text-muted-mauve">{l.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Log and insight buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.4 }}
          className="flex gap-3"
        >
          <GlassButton
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => setLogSheetOpen(true)}
            leftIcon={<Plus size={18} />}
          >
            Log Today
          </GlassButton>
          <GlassButton
            variant="secondary"
            size="lg"
            onClick={() => setInfoSheetOpen(true)}
            leftIcon={<Info size={18} />}
          >
            Guide
          </GlassButton>
        </motion.div>

        {/* Symptom patterns card */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.4 }}>
          <GlassCard padding="p-5">
            <h3 className="font-heading font-600 text-sm text-dark-peony mb-3">Symptom Categories</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { emoji: '😣', label: 'Cramps', logged: 3 },
                { emoji: '😪', label: 'Fatigue', logged: 5 },
                { emoji: '🤕', label: 'Headache', logged: 1 },
                { emoji: '🤢', label: 'Nausea', logged: 0 },
                { emoji: '😤', label: 'Bloating', logged: 2 },
                { emoji: '😔', label: 'Mood', logged: 4 },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center text-center p-2 rounded-xl bg-petal-blush/30">
                  <span className="text-xl mb-1">{s.emoji}</span>
                  <span className="font-body text-[11px] text-dark-peony font-medium">{s.label}</span>
                  {s.logged > 0 && (
                    <span className="font-body text-[10px] text-muted-mauve">{s.logged}× logged</span>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Medical disclaimer */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <GlassCard padding="p-3" className="border-petal-blush/30">
            <p className="font-body text-[11px] text-muted-mauve text-center leading-relaxed">
              🏥 HERLIFE provides general informational tracking. It is not a medical device and predictions are not contraception. Consult a healthcare professional for medical advice.
            </p>
          </GlassCard>
        </motion.div>
      </div>

      {/* Log period sheet */}
      <LogPeriodSheet isOpen={logSheetOpen} onClose={() => setLogSheetOpen(false)} />

      {/* Symptom guide sheet */}
      <SymptomGuide isOpen={infoSheetOpen} onClose={() => setInfoSheetOpen(false)} />
    </div>
  );
}
