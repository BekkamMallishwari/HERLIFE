import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Heart, Shield, FileText, Sparkles, Bell, Plus, Smile, Zap } from 'lucide-react';
import { LunaMascot } from '@/components/mascot/LunaMascot';
import { GlassCard } from '@/components/glass/GlassCard';
import { GlassButton } from '@/components/glass/GlassButton';
import { LiquidProgress } from '@/components/glass/LiquidProgress';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function getTodayString(): string {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

export function DashboardPage() {
  const navigate = useNavigate();
  const name = localStorage.getItem('herlife_name') || 'there';
  const modules: string[] = JSON.parse(localStorage.getItem('herlife_modules') || '[]');

  const hasPeriod = modules.includes('period-tracking');
  const hasSafety = modules.includes('personal-safety');
  const hasWellness = modules.includes('wellness');
  const hasNotes = modules.includes('notes');

  const quickActions = [
    hasPeriod && { icon: '🌙', label: 'Log Period', to: '/app/health/period', color: 'from-vivid-peony to-deep-rose' },
    hasWellness && { icon: '😊', label: 'Mood Check-in', to: '/app/health/wellness', color: 'from-soft-pink-rose to-peony-coral' },
    hasNotes && { icon: '📝', label: 'Add Note', to: '/app/notes', color: 'from-pale-pink to-petal-blush' },
    hasSafety && { icon: '🛡️', label: 'Safety Journey', to: '/app/safety', color: 'from-wine-rose to-dark-peony' },
  ].filter(Boolean) as { icon: string; label: string; to: string; color: string }[];

  return (
    <div className="min-h-dvh bg-petal-white relative overflow-x-hidden">
      {/* Background decorative */}
      <div className="absolute top-14 right-0 w-56 h-56 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FCD4E6, #D84080)' }} />
      <div className="absolute bottom-40 left-0 w-44 h-44 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFF0F6, #B01050)' }} />

      <div className="pt-20 pb-6 px-4 max-w-xl mx-auto flex flex-col gap-5">

        {/* Greeting card with Luna */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard padding="p-5" className="relative overflow-hidden">
            {/* Gradient shimmer */}
            <div className="absolute inset-0 opacity-10 gradient-blush rounded-card pointer-events-none" />

            <div className="flex items-end justify-between gap-4 relative z-10">
              <div className="flex-1">
                <p className="font-body text-xs text-muted-mauve mb-0.5">{getTodayString()}</p>
                <h2 className="font-heading font-700 text-xl text-dark-peony">
                  {getGreeting()}, {name}! 🌸
                </h2>
                <p className="font-body text-sm text-rose-berry mt-1">
                  How are you feeling today?
                </p>
                {hasWellness && (
                  <div className="mt-3">
                    <GlassButton
                      variant="glass"
                      size="sm"
                      onClick={() => navigate('/app/health/wellness')}
                      leftIcon={<Smile size={14} />}
                    >
                      Daily Check-in
                    </GlassButton>
                  </div>
                )}
              </div>
              <LunaMascot expression="idle" size={110} className="flex-shrink-0" />
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick actions */}
        {quickActions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <h3 className="font-heading font-600 text-sm text-dark-peony mb-3 px-1">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, i) => (
                <motion.button
                  key={action.to}
                  onClick={() => navigate(action.to)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                  className="glass-card p-4 text-left flex flex-col gap-2 cursor-pointer hover:border-pale-pink/60 transition-all"
                >
                  <span className="text-2xl">{action.icon}</span>
                  <span className="font-body text-sm font-medium text-dark-peony">{action.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Period cycle card */}
        {hasPeriod && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.4 }}
          >
            <GlassCard padding="p-5" hover onClick={() => navigate('/app/health/period')}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full gradient-peony flex items-center justify-center">
                    <span className="text-sm">🌙</span>
                  </div>
                  <span className="font-heading font-600 text-sm text-dark-peony">Cycle Overview</span>
                </div>
                <span className="text-xs font-body text-muted-mauve">View all →</span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: 'Cycle Day', value: '14', sub: 'of 28' },
                  { label: 'Next Period', value: '14', sub: 'days away' },
                  { label: 'Phase', value: 'Ovulation', sub: 'estimated' },
                ].map(stat => (
                  <div key={stat.label} className="flex flex-col items-center text-center p-2 rounded-card-sm bg-petal-blush/40">
                    <span className="font-heading font-700 text-xl text-dark-peony leading-none">{stat.value}</span>
                    <span className="font-body text-[10px] text-muted-mauve mt-0.5">{stat.sub}</span>
                    <span className="font-body text-[10px] text-deep-rose font-medium mt-0.5">{stat.label}</span>
                  </div>
                ))}
              </div>

              <LiquidProgress value={50} label="Cycle progress" showPercent />
            </GlassCard>
          </motion.div>
        )}

        {/* Wellness mood card */}
        {hasWellness && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.4 }}
          >
            <GlassCard padding="p-5" hover onClick={() => navigate('/app/health/wellness')}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-petal-blush flex items-center justify-center">
                    <Sparkles size={16} className="text-vivid-peony" />
                  </div>
                  <span className="font-heading font-600 text-sm text-dark-peony">Today's Mood</span>
                </div>
                <span className="text-xs font-body text-muted-mauve">Log →</span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {[
                  { emoji: '😊', label: 'Great', value: 'great' },
                  { emoji: '🙂', label: 'Good', value: 'good' },
                  { emoji: '😐', label: 'Okay', value: 'okay' },
                  { emoji: '😕', label: 'Low', value: 'low' },
                  { emoji: '😔', label: 'Rough', value: 'rough' },
                ].map(mood => (
                  <button
                    key={mood.value}
                    className="flex flex-col items-center gap-1.5 p-2.5 rounded-2xl min-w-[52px] hover:bg-petal-blush/60 transition-all border border-transparent hover:border-pale-pink/50"
                  >
                    <span className="text-2xl">{mood.emoji}</span>
                    <span className="text-[10px] font-body text-muted-mauve">{mood.label}</span>
                  </button>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* SOS button (always visible if safety enabled) */}
        {hasSafety && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/app/safety')}
                className="btn-emergency flex-1 py-3 text-sm"
                aria-label="Emergency SOS — tap to open safety features"
              >
                🚨 SOS Emergency
              </button>
              <GlassButton
                variant="secondary"
                size="md"
                onClick={() => navigate('/app/safety')}
                leftIcon={<Shield size={16} />}
              >
                Safety
              </GlassButton>
            </div>
          </motion.div>
        )}

        {/* Notes preview */}
        {hasNotes && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.34, duration: 0.4 }}
          >
            <GlassCard padding="p-5" hover onClick={() => navigate('/app/notes')}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-petal-blush flex items-center justify-center">
                    <FileText size={16} className="text-deep-rose" />
                  </div>
                  <span className="font-heading font-600 text-sm text-dark-peony">Recent Notes</span>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); navigate('/app/notes?new=1'); }}
                  className="w-7 h-7 rounded-full gradient-peony flex items-center justify-center shadow-soft"
                  aria-label="Create new note"
                >
                  <Plus size={14} className="text-white" />
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { title: 'Doctor appointment prep', category: 'Health', color: '#FCD4E6' },
                  { title: 'Weekly gratitude', category: 'Personal', color: '#F7D6DC' },
                ].map(note => (
                  <div key={note.title} className="flex items-center gap-3 p-3 rounded-card-sm bg-petal-blush/30">
                    <div className="w-2 h-2 rounded-full" style={{ background: '#D84080' }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm text-dark-peony font-medium truncate">{note.title}</p>
                      <p className="font-body text-xs text-muted-mauve">{note.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Module activation prompt if none selected */}
        {modules.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard padding="p-6" className="text-center border-pale-pink/50">
              <p className="text-3xl mb-3">🌸</p>
              <h3 className="font-heading font-700 text-lg text-dark-peony mb-2">Set up your modules</h3>
              <p className="font-body text-sm text-muted-mauve mb-4">
                Choose what you'd like HERLIFE to help you with.
              </p>
              <GlassButton variant="primary" onClick={() => navigate('/onboarding')}>
                Get Started
              </GlassButton>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
