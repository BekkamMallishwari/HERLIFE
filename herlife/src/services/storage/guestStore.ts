import Dexie, { Table } from 'dexie';
import type { Note, MoodLog, PeriodLog, MenstrualCycle, UserProfile, UserModule } from '@/types/common';

class HerlifeGuestDB extends Dexie {
  profiles!: Table<UserProfile, string>;
  user_modules!: Table<UserModule, string>;
  period_logs!: Table<PeriodLog, string>;
  menstrual_cycles!: Table<MenstrualCycle, string>;
  mood_logs!: Table<MoodLog, string>;
  notes!: Table<Note, string>;

  constructor() {
    super('herlife_guest');
    this.version(1).stores({
      profiles: '&id',
      user_modules: '&id, module_name',
      period_logs: '&id, log_date',
      menstrual_cycles: '&id, start_date',
      mood_logs: '&id, log_date',
      notes: '&id, is_pinned, is_archived, updated_at',
    });
  }
}

export const guestDB = new HerlifeGuestDB();

// Convenience helper: export all guest data for migration
export const guestStore = {
  async exportAll() {
    const [profiles, user_modules, period_logs, menstrual_cycles, mood_logs, notes] =
      await Promise.all([
        guestDB.profiles.toArray(),
        guestDB.user_modules.toArray(),
        guestDB.period_logs.toArray(),
        guestDB.menstrual_cycles.toArray(),
        guestDB.mood_logs.toArray(),
        guestDB.notes.toArray(),
      ]);
    return { profiles, user_modules, period_logs, menstrual_cycles, mood_logs, notes };
  },

  async clearAll() {
    await Promise.all([
      guestDB.profiles.clear(),
      guestDB.user_modules.clear(),
      guestDB.period_logs.clear(),
      guestDB.menstrual_cycles.clear(),
      guestDB.mood_logs.clear(),
      guestDB.notes.clear(),
    ]);
  },
};
