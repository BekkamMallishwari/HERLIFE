import { useState } from 'react';
import { GlassInput } from '@/components/glass/GlassInput';
import { GlassButton } from '@/components/glass/GlassButton';
import { GlassCard } from '@/components/glass/GlassCard';
import type { OnboardingData } from '../components/OnboardingFlow';

interface Props {
  selectedModules: string[];
  onNext: (data: Partial<OnboardingData>) => void;
}

export function ConditionalSetupStep({ selectedModules, onNext }: Props) {
  const [data, setData] = useState<Partial<OnboardingData>>({});
  const hasPeriod = selectedModules.includes('period-tracking');
  const hasPregnancy = selectedModules.includes('pregnancy');
  const hasPostpartum = selectedModules.includes('postpartum');
  const hasMenopause = selectedModules.includes('menopause');

  const menopauseStages = ['Perimenopause', 'Menopause', 'Postmenopause', 'Unsure'];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading font-700 text-2xl text-dark-peony mb-1">
          A little more detail 🌷
        </h2>
        <p className="font-body text-sm text-muted-mauve">
          This helps us personalise your experience. Everything is optional — you can fill it in later.
        </p>
      </div>

      {hasPeriod && (
        <GlassCard padding="p-4" className="border-petal-blush/40">
          <h3 className="font-heading font-600 text-base text-dark-peony mb-3">🌙 Period Tracking</h3>
          <div className="flex flex-col gap-3">
            <GlassInput
              label="When did your last period start? (optional)"
              type="date"
              onChange={e => setData(d => ({ ...d, period_last_start: e.target.value }))}
            />
            <div className="grid grid-cols-2 gap-3">
              <GlassInput
                label="Average cycle length (days)"
                type="number"
                placeholder="28"
                min={15}
                max={60}
                onChange={e => setData(d => ({ ...d, period_cycle_length: Number(e.target.value) }))}
              />
              <GlassInput
                label="Average period length (days)"
                type="number"
                placeholder="5"
                min={1}
                max={15}
                onChange={e => setData(d => ({ ...d, period_duration: Number(e.target.value) }))}
              />
            </div>
          </div>
        </GlassCard>
      )}

      {hasPregnancy && (
        <GlassCard padding="p-4" className="border-petal-blush/40">
          <h3 className="font-heading font-600 text-base text-dark-peony mb-3">🤰 Pregnancy</h3>
          <GlassInput
            label="Estimated due date (optional)"
            type="date"
            hint="Leave blank if you're not sure yet."
            onChange={e => setData(d => ({ ...d, pregnancy_due_date: e.target.value }))}
          />
        </GlassCard>
      )}

      {hasPostpartum && (
        <GlassCard padding="p-4" className="border-petal-blush/40">
          <h3 className="font-heading font-600 text-base text-dark-peony mb-3">👶 Postpartum</h3>
          <GlassInput
            label="Delivery date (optional)"
            type="date"
            onChange={e => setData(d => ({ ...d, postpartum_delivery_date: e.target.value }))}
          />
        </GlassCard>
      )}

      {hasMenopause && (
        <GlassCard padding="p-4" className="border-petal-blush/40">
          <h3 className="font-heading font-600 text-base text-dark-peony mb-3">🌸 Menopause Stage</h3>
          <div className="grid grid-cols-2 gap-2">
            {menopauseStages.map(stage => (
              <button
                key={stage}
                type="button"
                onClick={() => setData(d => ({ ...d, menopause_stage: stage }))}
                className={`py-2 px-3 rounded-card-sm text-sm font-body font-medium transition-all border ${
                  data.menopause_stage === stage
                    ? 'gradient-peony text-white border-transparent'
                    : 'border-petal-blush/50 text-muted-mauve hover:bg-petal-blush/30'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </GlassCard>
      )}

      <GlassCard padding="p-3" className="border-petal-blush/30">
        <p className="text-xs font-body text-muted-mauve leading-relaxed">
          🏥 HERLIFE is an informational and tracking companion. It is not a substitute for professional medical advice, diagnosis, or treatment.
        </p>
      </GlassCard>

      <GlassButton
        variant="primary"
        size="lg"
        fullWidth
        onClick={() => onNext(data)}
      >
        Let's go! 🌸
      </GlassButton>
    </div>
  );
}
