import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PersonalInfoStep } from '../steps/PersonalInfoStep';
import { ModuleSelectionStep } from '../steps/ModuleSelectionStep';
import { ConditionalSetupStep } from '../steps/ConditionalSetupStep';
import { LunaMascot } from '@/components/mascot/LunaMascot';
import { LiquidProgress } from '@/components/glass/LiquidProgress';

type Step = 'personal' | 'modules' | 'conditional' | 'done';

export interface OnboardingData {
  preferred_name: string;
  date_of_birth: string;
  pronouns?: string;
  country?: string;
  timezone: string;
  selected_modules: string[];
  period_last_start?: string;
  period_cycle_length?: number;
  period_duration?: number;
  pregnancy_due_date?: string;
  postpartum_delivery_date?: string;
  menopause_stage?: string;
}

const STEPS: Step[] = ['personal', 'modules', 'conditional', 'done'];

export function OnboardingFlow() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('personal');
  const [data, setData] = useState<Partial<OnboardingData>>({
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    selected_modules: [],
  });

  const stepIndex = STEPS.indexOf(step);
  const progress = ((stepIndex) / (STEPS.length - 1)) * 100;

  const handlePersonalDone = (personalData: Partial<OnboardingData>) => {
    setData(d => ({ ...d, ...personalData }));
    setStep('modules');
  };

  const handleModulesDone = (modules: string[]) => {
    setData(d => ({ ...d, selected_modules: modules }));
    const needsConditional = modules.some(m =>
      ['period-tracking', 'pregnancy', 'postpartum', 'menopause'].includes(m)
    );
    setStep(needsConditional ? 'conditional' : 'done');
  };

  const handleConditionalDone = (conditionalData: Partial<OnboardingData>) => {
    setData(d => ({ ...d, ...conditionalData }));
    setStep('done');
  };

  const handleFinish = async () => {
    // Save to localStorage / Supabase
    localStorage.setItem('herlife_onboarded', 'true');
    localStorage.setItem('herlife_modules', JSON.stringify(data.selected_modules || []));
    navigate('/app', { replace: true });
  };

  if (step === 'done') {
    handleFinish();
    return null;
  }

  const lunaMap: Record<Step, 'wave' | 'bounce' | 'encourage' | 'celebrate'> = {
    personal: 'wave',
    modules: 'bounce',
    conditional: 'encourage',
    done: 'celebrate',
  };

  return (
    <div className="min-h-dvh bg-petal-white flex flex-col px-5 py-8 max-w-lg mx-auto relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FCD4E6, #D84080)' }} />

      {/* Header */}
      <div className="flex flex-col items-center mb-8 relative z-10">
        <LunaMascot expression={lunaMap[step]} size={110} />
        <div className="mt-4 w-full max-w-xs">
          <LiquidProgress value={progress} showPercent />
        </div>
      </div>

      {/* Steps */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 relative z-10"
        >
          {step === 'personal' && (
            <PersonalInfoStep onNext={handlePersonalDone} initialData={data} />
          )}
          {step === 'modules' && (
            <ModuleSelectionStep
              onNext={handleModulesDone}
              initialSelected={data.selected_modules || []}
            />
          )}
          {step === 'conditional' && (
            <ConditionalSetupStep
              selectedModules={data.selected_modules || []}
              onNext={handleConditionalDone}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
