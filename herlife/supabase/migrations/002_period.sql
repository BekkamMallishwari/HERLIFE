-- ============================================================
-- HERLIFE — Migration 002: Period tracking
-- ============================================================

CREATE TABLE menstrual_cycles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  start_date      DATE NOT NULL,
  end_date        DATE,
  cycle_length    INT CHECK (cycle_length BETWEEN 10 AND 90),
  period_duration INT CHECK (period_duration BETWEEN 1 AND 20),
  regularity      TEXT CHECK (regularity IN ('regular','irregular','unknown')),
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, start_date)
);

CREATE TABLE period_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  cycle_id        UUID REFERENCES menstrual_cycles(id) ON DELETE SET NULL,
  log_date        DATE NOT NULL,
  flow_intensity  TEXT CHECK (flow_intensity IN ('spotting','light','medium','heavy')),
  pain_intensity  SMALLINT CHECK (pain_intensity BETWEEN 0 AND 10),
  symptoms        JSONB DEFAULT '[]',
  energy_level    SMALLINT CHECK (energy_level BETWEEN 1 AND 5),
  sleep_hours     NUMERIC(4,1) CHECK (sleep_hours BETWEEN 0 AND 24),
  notes           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, log_date)
);

CREATE TABLE cycle_predictions (
  id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                 UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  predicted_start         DATE NOT NULL,
  predicted_end           DATE NOT NULL,
  predicted_fertile_start DATE,
  predicted_fertile_end   DATE,
  confidence              NUMERIC(4,3) CHECK (confidence BETWEEN 0 AND 1),
  calculated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_cycles_user_start      ON menstrual_cycles(user_id, start_date DESC);
CREATE INDEX idx_period_logs_user_date  ON period_logs(user_id, log_date DESC);
CREATE INDEX idx_predictions_user       ON cycle_predictions(user_id, calculated_at DESC);

-- RLS
ALTER TABLE menstrual_cycles   ENABLE ROW LEVEL SECURITY;
ALTER TABLE period_logs        ENABLE ROW LEVEL SECURITY;
ALTER TABLE cycle_predictions  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "cycles_self"      ON menstrual_cycles  FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "period_logs_self" ON period_logs       FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "preds_self"       ON cycle_predictions FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
