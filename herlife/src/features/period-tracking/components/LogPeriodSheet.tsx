import { useState } from 'react';
import { GlassBottomSheet } from '@/components/glass/GlassBottomSheet';
import { GlassButton } from '@/components/glass/GlassButton';
import { GlassCard } from '@/components/glass/GlassCard';
import type { FlowIntensity } from '@/types/common';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: LogData) => void;
}

export interface LogData {
  flow?: FlowIntensity;
  pain?: number;
  symptoms: string[];
  energy?: number;
  sleepHours?: number;
  notes?: string;
}

const flowOptions: { value: FlowIntensity; label: string; emoji: string; color: string }[] = [
  { value: 'spotting', label: 'Spotting', emoji: '•', color: 'from-blush-mist to-pale-pink' },
  { value: 'light', label: 'Light', emoji: '◦', color: 'from-soft-pink-rose to-peony-coral' },
  { value: 'medium', label: 'Medium', emoji: '●', color: 'from-vivid-peony to-peony-red' },
  { value: 'heavy', label: 'Heavy', emoji: '⬤', color: 'from-deep-rose to-dark-peony' },
];

const symptomOptions = [
  { id: 'cramps', label: 'Cramps', emoji: '😣' },
  { id: 'headache', label: 'Headache', emoji: '🤕' },
  { id: 'bloating', label: 'Bloating', emoji: '😤' },
  { id: 'back-pain', label: 'Back Pain', emoji: '😬' },
  { id: 'fatigue', label: 'Fatigue', emoji: '😪' },
  { id: 'acne', label: 'Acne', emoji: '😞' },
  { id: 'breast-tender', label: 'Breast Tenderness', emoji: '💔' },
  { id: 'nausea', label: 'Nausea', emoji: '🤢' },
  { id: 'mood-changes', label: 'Mood Changes', emoji: '🎭' },
];

export function LogPeriodSheet({ isOpen, onClose, onSave }: Props) {
  const [flow, setFlow] = useState<FlowIntensity | null>(null);
  const [pain, setPain] = useState(0);
  const [symptoms, setSymptoms] = useState<Set<string>>(new Set());
  const [energy, setEnergy] = useState(3);
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const toggleSymptom = (id: string) => {
    setSymptoms(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    const data: LogData = {
      flow: flow ?? undefined,
      pain,
      symptoms: Array.from(symptoms),
      energy,
      notes,
    };
    // TODO: persist to Supabase / IndexedDB
    await new Promise(r => setTimeout(r, 600));
    onSave?.(data);
    setIsSaving(false);
    onClose();
  };

  return (
    <GlassBottomSheet isOpen={isOpen} onClose={onClose} title="Log Today" snapHeight="full">
      <div className="flex flex-col gap-5 pb-6">

        {/* Flow */}
        <div>
          <p className="font-heading font-600 text-sm text-dark-peony mb-2">Flow</p>
          <div className="grid grid-cols-4 gap-2">
            {flowOptions.map(opt => (
              <button
                key={opt.value}
                onClick={() => setFlow(opt.value === flow ? null : opt.value)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all ${
                  flow === opt.value
                    ? `bg-gradient-to-b ${opt.color} text-white border-transparent shadow-soft`
                    : 'border-petal-blush/50 text-muted-mauve hover:bg-petal-blush/30'
                }`}
              >
                <span className="text-lg leading-none">{opt.emoji}</span>
                <span className="text-[11px] font-body font-medium leading-none">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Pain */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className="font-heading font-600 text-sm text-dark-peony">Pain Level</p>
            <span className="font-body text-sm font-semibold text-deep-rose">{pain}/10</span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            value={pain}
            onChange={e => setPain(Number(e.target.value))}
            className="w-full h-2 appearance-none rounded-full cursor-pointer"
            style={{
              background: `linear-gradient(90deg, #780830 0%, #D84080 ${pain * 10}%, rgba(252,212,230,0.6) ${pain * 10}%)`,
            }}
          />
          <div className="flex justify-between mt-1">
            <span className="text-[10px] font-body text-muted-mauve">None</span>
            <span className="text-[10px] font-body text-muted-mauve">Severe</span>
          </div>
          {pain >= 7 && (
            <GlassCard padding="p-3" className="mt-2 border-emergency/30 bg-emergency/5">
              <p className="font-body text-xs text-emergency leading-relaxed">
                ⚠️ Severe pain (7+) that is unusual or debilitating warrants professional assessment. Please consult a healthcare provider.
              </p>
            </GlassCard>
          )}
        </div>

        {/* Symptoms */}
        <div>
          <p className="font-heading font-600 text-sm text-dark-peony mb-2">Symptoms</p>
          <div className="grid grid-cols-3 gap-2">
            {symptomOptions.map(s => (
              <button
                key={s.id}
                onClick={() => toggleSymptom(s.id)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border transition-all ${
                  symptoms.has(s.id)
                    ? 'bg-petal-blush border-peony-red/50 text-dark-peony shadow-soft'
                    : 'border-petal-blush/40 text-muted-mauve hover:bg-petal-blush/30'
                }`}
              >
                <span className="text-xl">{s.emoji}</span>
                <span className="text-[11px] font-body font-medium leading-tight text-center">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Energy */}
        <div>
          <p className="font-heading font-600 text-sm text-dark-peony mb-2">Energy Level</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map(e => (
              <button
                key={e}
                onClick={() => setEnergy(e)}
                className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                  energy === e
                    ? 'gradient-peony text-white border-transparent shadow-soft'
                    : 'border-petal-blush/50 text-muted-mauve hover:bg-petal-blush/30'
                }`}
              >
                {['😴', '😪', '😐', '🙂', '⚡'][e - 1]}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <p className="font-heading font-600 text-sm text-dark-peony mb-2">Notes (optional)</p>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Anything else you'd like to note…"
            rows={3}
            className="glass-input w-full px-4 py-3 text-sm font-body text-dark-peony placeholder-muted-mauve/60 focus:outline-none focus:ring-2 focus:ring-peony-red/40 resize-none"
          />
        </div>

        <GlassButton variant="primary" size="lg" fullWidth isLoading={isSaving} onClick={handleSave}>
          Save Log ✓
        </GlassButton>
      </div>
    </GlassBottomSheet>
  );
}
