-- ============================================================
-- HERLIFE — Migration 003: Pregnancy, Postpartum, Menopause
-- ============================================================

-- ── Pregnancy ─────────────────────────────────────────────
CREATE TABLE pregnancy_profiles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  due_date    DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE pregnancy_logs (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  log_date   DATE NOT NULL,
  week       SMALLINT,
  symptoms   JSONB DEFAULT '[]',
  weight_kg  NUMERIC(5,2),
  notes      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE appointments (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  module       TEXT NOT NULL CHECK (module IN ('pregnancy','postpartum','menopause','general')),
  title        TEXT NOT NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  location     TEXT,
  notes        TEXT,
  reminder_min INT DEFAULT 60,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Postpartum ────────────────────────────────────────────
CREATE TABLE postpartum_profiles (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  delivery_date DATE NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE postpartum_logs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  log_date     DATE NOT NULL,
  mood         TEXT,
  symptoms     JSONB DEFAULT '[]',
  sleep_hours  NUMERIC(4,1),
  feed_count   SMALLINT,
  notes        TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Menopause ─────────────────────────────────────────────
CREATE TABLE menopause_profiles (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID UNIQUE NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  stage              TEXT CHECK (stage IN ('perimenopause','menopause','postmenopause','unknown')),
  symptoms_tracking  JSONB DEFAULT '[]',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE menopause_logs (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  log_date   DATE NOT NULL,
  symptoms   JSONB DEFAULT '[]',
  severity   JSONB DEFAULT '{}',
  notes      TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS on all
ALTER TABLE pregnancy_profiles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE pregnancy_logs      ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments        ENABLE ROW LEVEL SECURITY;
ALTER TABLE postpartum_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE postpartum_logs     ENABLE ROW LEVEL SECURITY;
ALTER TABLE menopause_profiles  ENABLE ROW LEVEL SECURITY;
ALTER TABLE menopause_logs      ENABLE ROW LEVEL SECURITY;

CREATE POLICY "preg_profile_self" ON pregnancy_profiles  FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "preg_logs_self"    ON pregnancy_logs      FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "appts_self"        ON appointments        FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "pp_profile_self"   ON postpartum_profiles FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "pp_logs_self"      ON postpartum_logs     FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "meno_profile_self" ON menopause_profiles  FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "meno_logs_self"    ON menopause_logs      FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
