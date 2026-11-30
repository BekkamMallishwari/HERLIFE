import { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Check, CheckCheck, Filter } from 'lucide-react';
import { format, isToday, isYesterday, parseISO } from 'date-fns';
import { GlassCard } from '@/components/glass/GlassCard';
import { GlassButton } from '@/components/glass/GlassButton';
import type { AppNotification, NotificationCategory } from '@/types/common';

// ─── Sample notifications ─────────────────────────────────────────────────────
const SAMPLE: AppNotification[] = [
  { id: '1', user_id: 'u1', category: 'period',   title: 'Period coming up 🌙',         body: 'Your period is estimated in 2 days. You might want to prepare.',              is_read: false, created_at: new Date().toISOString() },
  { id: '2', user_id: 'u1', category: 'wellness',  title: 'Daily check-in ✨',            body: 'How are you feeling today? Take a moment to log your mood.',                 is_read: false, created_at: new Date().toISOString() },
  { id: '3', user_id: 'u1', category: 'notes',     title: 'Reminder: Doctor appointment prep', body: 'You set a reminder for this note.',                                    is_read: true,  created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: '4', user_id: 'u1', category: 'general',   title: 'Welcome to HERLIFE 🌸',        body: 'Your personal wellness space is ready. Explore your modules.',               is_read: true,  created_at: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: '5', user_id: 'u1', category: 'wellness',  title: 'You logged 7 days in a row! 🔥', body: 'Amazing streak! Keep showing up for yourself.',                           is_read: true,  created_at: new Date(Date.now() - 86400000 * 3).toISOString() },
];

const CATEGORY_META: Record<NotificationCategory, { emoji: string; color: string; label: string }> = {
  period:    { emoji: '🌙', color: '#D84080', label: 'Period' },
  pregnancy: { emoji: '🤰', color: '#CC5671', label: 'Pregnancy' },
  postpartum:{ emoji: '👶', color: '#E07A94', label: 'Postpartum' },
  menopause: { emoji: '🌸', color: '#B175A5', label: 'Menopause' },
  wellness:  { emoji: '✨', color: '#B23C59', label: 'Wellness' },
  notes:     { emoji: '📝', color: '#8E2B44', label: 'Notes' },
  safety:    { emoji: '🛡️', color: '#780830', label: 'Safety' },
  emergency: { emoji: '🚨', color: '#CC0000', label: 'Emergency' },
  general:   { emoji: '💜', color: '#6D1D32', label: 'General' },
};

function dateLabel(iso: string): string {
  const d = parseISO(iso);
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  return format(d, 'MMM d');
}

function groupByDate(notifications: AppNotification[]): Map<string, AppNotification[]> {
  const map = new Map<string, AppNotification[]>();
  for (const n of notifications) {
    const label = dateLabel(n.created_at);
    if (!map.has(label)) map.set(label, []);
    map.get(label)!.push(n);
  }
  return map;
}

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<AppNotification[]>(SAMPLE);
  const [activeFilter, setActiveFilter] = useState<NotificationCategory | 'all'>('all');

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const markRead = (id: string) => setNotifications(ns => ns.map(n => n.id === id ? { ...n, is_read: true } : n));
  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, is_read: true })));

  const filtered = notifications
    .filter(n => activeFilter === 'all' || n.category === activeFilter)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const grouped = groupByDate(filtered);

  const filterCategories: (NotificationCategory | 'all')[] = ['all', 'period', 'wellness', 'notes', 'safety', 'general'];

  return (
    <div className="min-h-dvh bg-petal-white">
      <div className="pt-20 pb-6 px-4 max-w-xl mx-auto flex flex-col gap-5">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="font-heading font-700 text-xl text-dark-peony">Notifications</h1>
            {unreadCount > 0 && (
              <p className="font-body text-xs text-muted-mauve">{unreadCount} unread</p>
            )}
          </div>
          {unreadCount > 0 && (
            <GlassButton variant="ghost" size="sm" leftIcon={<CheckCheck size={15} />} onClick={markAllRead}>
              Mark all read
            </GlassButton>
          )}
        </motion.div>

        {/* Category filter */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.06 }}
          className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {filterCategories.map(cat => {
            const meta = cat === 'all' ? null : CATEGORY_META[cat];
            return (
              <button key={cat} onClick={() => setActiveFilter(cat)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-pill border text-xs font-body font-semibold transition-all ${
                  activeFilter === cat
                    ? 'gradient-peony text-white border-transparent'
                    : 'border-petal-blush/60 text-muted-mauve hover:bg-petal-blush/30'
                }`}>
                {meta ? `${meta.emoji} ${meta.label}` : '✦ All'}
              </button>
            );
          })}
        </motion.div>

        {/* Notifications list */}
        {filtered.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center py-20 gap-3">
            <Bell size={40} className="text-petal-blush" />
            <p className="font-heading font-600 text-base text-dark-peony">All caught up!</p>
            <p className="font-body text-sm text-muted-mauve">No notifications here.</p>
          </motion.div>
        ) : (
          <div className="flex flex-col gap-5">
            {Array.from(grouped.entries()).map(([label, items]) => (
              <div key={label}>
                <p className="font-body text-xs font-semibold text-muted-mauve uppercase tracking-wider mb-2 px-1">{label}</p>
                <div className="flex flex-col gap-2">
                  {items.map((n, i) => {
                    const meta = CATEGORY_META[n.category];
                    return (
                      <motion.div
                        key={n.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => markRead(n.id)}
                        className={`glass-card p-4 cursor-pointer transition-all hover:shadow-soft ${
                          !n.is_read ? 'border-pale-pink/60' : 'border-petal-blush/30 opacity-80'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                            style={{ background: `${meta.color}18` }}>
                            {meta.emoji}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <p className="font-heading font-600 text-sm text-dark-peony leading-tight flex-1">{n.title}</p>
                              {!n.is_read && (
                                <span className="w-2 h-2 rounded-full bg-vivid-peony flex-shrink-0" />
                              )}
                            </div>
                            <p className="font-body text-xs text-muted-mauve leading-relaxed">{n.body}</p>
                            <p className="font-body text-[10px] text-muted-mauve/60 mt-1.5">
                              {format(parseISO(n.created_at), 'h:mm a')} · {meta.label}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
