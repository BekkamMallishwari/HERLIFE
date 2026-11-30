import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { GlassInput } from '@/components/glass/GlassInput';
import { GlassButton } from '@/components/glass/GlassButton';
import { GlassCard } from '@/components/glass/GlassCard';
import type { OnboardingData } from '../components/OnboardingFlow';

const schema = z.object({
  preferred_name: z.string().min(1, 'Please enter your name').max(50),
  date_of_birth: z.string().optional(),
  pronouns: z.string().optional(),
  country: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  onNext: (data: Partial<OnboardingData>) => void;
  initialData: Partial<OnboardingData>;
}

const pronounOptions = ['she/her', 'they/them', 'he/him', 'she/they', 'any', 'prefer not to say'];

export function PersonalInfoStep({ onNext, initialData }: Props) {
  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      preferred_name: initialData.preferred_name || '',
      date_of_birth: initialData.date_of_birth || '',
      pronouns: initialData.pronouns || '',
      country: initialData.country || '',
    },
  });

  const selectedPronouns = watch('pronouns');

  const onSubmit = (formData: FormData) => {
    onNext({ ...formData });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading font-700 text-2xl text-dark-peony mb-1">
          Let's get to know you 🌸
        </h2>
        <p className="font-body text-sm text-muted-mauve">
          Only the name is required. Everything else is optional and can be changed later.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <GlassInput
          label="What should we call you? *"
          placeholder="Your preferred name"
          error={errors.preferred_name?.message}
          {...register('preferred_name')}
        />

        <GlassInput
          label="Date of birth (optional)"
          type="date"
          hint="Used to calculate your age and show relevant content."
          {...register('date_of_birth')}
        />

        {/* Pronouns */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-deep-rose font-body">Pronouns (optional)</label>
          <div className="flex flex-wrap gap-2">
            {pronounOptions.map(p => (
              <button
                key={p}
                type="button"
                onClick={() => setValue('pronouns', selectedPronouns === p ? '' : p)}
                className={`px-3 py-1.5 rounded-pill text-xs font-body font-medium transition-all border ${
                  selectedPronouns === p
                    ? 'gradient-peony text-white border-transparent'
                    : 'border-petal-blush/60 text-muted-mauve hover:border-pale-pink hover:bg-petal-blush/30'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <GlassInput
          label="Country (optional)"
          placeholder="e.g. India, United States…"
          {...register('country')}
        />
      </div>

      <GlassCard padding="p-3" className="border-petal-blush/30">
        <p className="text-xs font-body text-muted-mauve leading-relaxed">
          🔒 Your personal information is stored securely and never shared with third parties.
        </p>
      </GlassCard>

      <GlassButton type="submit" variant="primary" size="lg" fullWidth>
        Continue →
      </GlassButton>
    </form>
  );
}
