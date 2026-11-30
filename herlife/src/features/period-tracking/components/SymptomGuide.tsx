import { GlassBottomSheet } from '@/components/glass/GlassBottomSheet';
import { GlassCard } from '@/components/glass/GlassCard';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    emoji: '🩸',
    title: 'Understanding Your Period',
    content: 'A typical menstrual cycle lasts 21–35 days. The period itself usually lasts 2–7 days. Cycles naturally vary from month to month due to stress, lifestyle, age, and hormonal factors.',
    source: 'NHS Women\'s Health | Reviewed 2024',
  },
  {
    emoji: '💊',
    title: 'Mild Period Pain',
    content: 'Warm compress, gentle walking, rest, hydration, and comfortable positioning can help. Over-the-counter pain relief options should be discussed with your pharmacist.',
    source: 'NHS | Reviewed 2024',
    mild: true,
  },
  {
    emoji: '⚠️',
    title: 'When to See a Doctor',
    content: 'Consult a healthcare professional if: periods are severely painful and disrupting daily life, bleeding is unusually heavy (soaking a pad/tampon every hour), you experience bleeding between periods, or your cycle has significantly changed.',
    source: 'RCOG | Reviewed 2024',
    warning: true,
  },
  {
    emoji: '🌱',
    title: 'Late Period',
    content: 'Common causes of a late period include stress, weight changes, excessive exercise, breastfeeding, hormonal contraception, PCOS, thyroid conditions, and perimenopause. A pregnancy test may be appropriate. If your period is more than a week late and a pregnancy test is negative, speak to your GP.',
    source: 'NHS | Reviewed 2024',
  },
  {
    emoji: '📅',
    title: 'Early Period',
    content: 'Periods arriving earlier than expected can be related to stress, weight changes, increased exercise, hormonal changes, or contraception. Repeated early bleeding or any unusual bleeding warrants professional assessment.',
    source: 'NHS | Reviewed 2024',
  },
];

export function SymptomGuide({ isOpen, onClose }: Props) {
  return (
    <GlassBottomSheet isOpen={isOpen} onClose={onClose} title="Period Health Guide" snapHeight="full">
      <div className="flex flex-col gap-4 pb-6">
        <p className="font-body text-xs text-muted-mauve leading-relaxed">
          🏥 This information is for educational purposes only and is not a substitute for professional medical advice. Always consult a qualified healthcare professional with concerns about your health.
        </p>

        {sections.map((s, i) => (
          <GlassCard
            key={i}
            padding="p-4"
            className={`${s.warning ? 'border-emergency/30 bg-emergency/5' : 'border-petal-blush/40'}`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">{s.emoji}</span>
              <div>
                <h4 className={`font-heading font-600 text-sm mb-1 ${s.warning ? 'text-emergency' : 'text-dark-peony'}`}>
                  {s.title}
                </h4>
                <p className="font-body text-xs text-muted-mauve leading-relaxed mb-2">{s.content}</p>
                <p className="font-body text-[10px] text-muted-mauve/70 italic">{s.source}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </GlassBottomSheet>
  );
}
