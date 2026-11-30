import { useState } from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '@/components/glass/GlassCard';
import { GlassButton } from '@/components/glass/GlassButton';
import type { ModuleName } from '@/types/common';

interface ModuleOption {
  id: ModuleName;
  label: string;
  description: string;
  emoji: string;
  gradient: string;
}

const modules: ModuleOption[] = [
  { id: 'period-tracking', label: 'Period Tracking', description: 'Track your cycle, symptoms & predictions', emoji: '🌙', gradient: 'from-vivid-peony to-deep-rose' },
  { id: 'pregnancy', label: 'Pregnancy', description: 'Weekly updates, milestones & appointments', emoji: '🤰', gradient: 'from-soft-pink-rose to-peony-coral' },
  { id: 'postpartum', label: 'Postpartum', description: 'Recovery, mood & feeding support', emoji: '👶', gradient: 'from-blush-mist to-pale-pink' },
  { id: 'menopause', label: 'Menopause', description: 'Symptom tracking & lifestyle guidance', emoji: '🌸', gradient: 'from-muted-mauve to-berry-wine' },
  { id: 'personal-safety', label: 'Personal Safety', description: 'SOS, journey tracking & safe routes', emoji: '🛡️', gradient: 'from-wine-rose to-dark-peony' },
  { id: 'wellness', label: 'Wellness & Mood', description: 'Daily mood check-ins & journaling', emoji: '✨', gradient: 'from-peony-coral to-soft-pink-rose' },
  { id: 'notes', label: 'Notes & Reminders', description: 'Personal organizer with reminders', emoji: '📝', gradient: 'from-pale-pink to-petal-blush' },
];

interface Props {
  onNext: (selected: string[]) => void;
  initialSelected: string[];
}

export function ModuleSelectionStep({ onNext, initialSelected }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set(initialSelected));

  const toggle = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading font-700 text-2xl text-dark-peony mb-1">
          What would you like HERLIFE to help you with?
        </h2>
        <p className="font-body text-sm text-muted-mauve">
          Select one or more. You can always change this later in your profile.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {modules.map((mod, i) => {
          const isSelected = selected.has(mod.id);
          return (
            <motion.button
              key={mod.id}
              type="button"
              onClick={() => toggle(mod.id)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className={`text-left transition-all duration-200 ${isSelected ? 'scale-[0.99]' : ''}`}
            >
              <GlassCard
                padding="p-4"
                className={`flex items-center gap-4 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-peony-red/60 bg-petal-blush/70 shadow-soft'
                    : 'border-petal-blush/30 hover:border-pale-pink/60'
                }`}
                noBorder={false}
              >
                {/* Emoji badge */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${
                  isSelected ? 'gradient-peony shadow-soft' : 'bg-petal-blush/60'
                }`}>
                  {mod.emoji}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-heading font-600 text-base text-dark-peony leading-tight">{mod.label}</p>
                  <p className="font-body text-xs text-muted-mauve mt-0.5 leading-relaxed">{mod.description}</p>
                </div>

                {/* Checkmark */}
                <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center transition-all ${
                  isSelected ? 'gradient-peony' : 'border-2 border-petal-blush/60'
                }`}>
                  {isSelected && (
                    <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5L4.5 8.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
              </GlassCard>
            </motion.button>
          );
        })}
      </div>

      <GlassButton
        variant="primary"
        size="lg"
        fullWidth
        disabled={selected.size === 0}
        onClick={() => onNext(Array.from(selected))}
      >
        {selected.size === 0 ? 'Select at least one' : `Continue with ${selected.size} module${selected.size > 1 ? 's' : ''} →`}
      </GlassButton>
    </div>
  );
}
