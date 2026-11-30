-- ============================================================
-- HERLIFE — Migration 005: Wellness + Notes + Notifications
-- ============================================================

-- ── Wellness ──────────────────────────────────────────────
CREATE TABLE mood_logs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  log_date      DATE NOT NULL,
  mood          TEXT NOT NULL CHECK (mood IN ('great','good','okay','low','rough')),
  energy        SMALLINT CHECK (energy BETWEEN 1 AND 5),
  stress        SMALLINT CHECK (stress BETWEEN 1 AND 5),
  sleep_quality SMALLINT CHECK (sleep_quality BETWEEN 1 AND 5),
  selfcare      JSONB DEFAULT '[]',
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, log_date)
);

CREATE TABLE wellness_journals (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  entry_date    DATE NOT NULL,
  gratitude     TEXT,
  free_write    TEXT,
  selfcare_activities JSONB DEFAULT '[]',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, entry_date)
);

-- ── Notes ─────────────────────────────────────────────────
CREATE TABLE note_categories (
  id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name    TEXT NOT NULL,
  color   TEXT NOT NULL DEFAULT '#D84080',
  icon    TEXT NOT NULL DEFAULT '📝'
);

CREATE TABLE notes (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category_id      UUID REFERENCES note_categories(id) ON DELETE SET NULL,
  title            TEXT NOT NULL DEFAULT '',
  content          TEXT NOT NULL DEFAULT '',
  is_pinned        BOOLEAN NOT NULL DEFAULT FALSE,
  is_archived      BOOLEAN NOT NULL DEFAULT FALSE,
  has_checklist    BOOLEAN NOT NULL DEFAULT FALSE,
  checklist_items  JSONB DEFAULT '[]',
  reminder_at      TIMESTAMPTZ,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE note_reminders (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  note_id    UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  remind_at  TIMESTAMPTZ NOT NULL,
  sent       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Notifications ─────────────────────────────────────────
CREATE TABLE notifications (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category   TEXT NOT NULL CHECK (category IN ('period','pregnancy','postpartum','menopause','wellness','notes','safety','emergency','general')),
  title      TEXT NOT NULL,
  body       TEXT NOT NULL,
  is_read    BOOLEAN NOT NULL DEFAULT FALSE,
  data       JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notification_schedules (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category        TEXT NOT NULL,
  scheduled_for   TIMESTAMPTZ NOT NULL,
  payload         JSONB DEFAULT '{}',
  sent            BOOLEAN NOT NULL DEFAULT FALSE,
  sent_at         TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_mood_logs_user_date     ON mood_logs(user_id, log_date DESC);
CREATE INDEX idx_journals_user_date      ON wellness_journals(user_id, entry_date DESC);
CREATE INDEX idx_notes_user_updated      ON notes(user_id, updated_at DESC);
CREATE INDEX idx_notes_pinned            ON notes(user_id, is_pinned) WHERE is_pinned = TRUE;
CREATE INDEX idx_notifs_user_read        ON notifications(user_id, is_read, created_at DESC);
CREATE INDEX idx_notif_sched_pending     ON notification_schedules(scheduled_for) WHERE sent = FALSE;

-- Triggers
CREATE TRIGGER trg_notes_updated    BEFORE UPDATE ON notes              FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_journals_updated BEFORE UPDATE ON wellness_journals  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- RLS
ALTER TABLE mood_logs              ENABLE ROW LEVEL SECURITY;
ALTER TABLE wellness_journals      ENABLE ROW LEVEL SECURITY;
ALTER TABLE note_categories        ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes                  ENABLE ROW LEVEL SECURITY;
ALTER TABLE note_reminders         ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications          ENABLE ROW LEVEL SECURITY;
ALTER TABLE notification_schedules ENABLE ROW LEVEL SECURITY;

CREATE POLICY "mood_self"      ON mood_logs              FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "journal_self"   ON wellness_journals      FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "note_cats_self" ON note_categories        FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "notes_self"     ON notes                  FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "note_rem_self"  ON note_reminders         FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "notifs_self"    ON notifications          FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "notif_sched_self" ON notification_schedules FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
