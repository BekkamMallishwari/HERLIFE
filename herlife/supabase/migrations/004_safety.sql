-- ============================================================
-- HERLIFE — Migration 004: Safety
-- ============================================================

CREATE TABLE emergency_contacts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  phone        TEXT NOT NULL,
  relationship TEXT,
  is_primary   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE safety_journeys (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  destination      TEXT NOT NULL,
  route_info       JSONB DEFAULT '{}',
  started_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expected_arrival TIMESTAMPTZ NOT NULL,
  arrived_at       TIMESTAMPTZ,
  checkin_interval INT NOT NULL DEFAULT 10, -- minutes
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','completed','missed','sos')),
  contacts_notified UUID[] DEFAULT '{}'
);

CREATE TABLE safety_checkins (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  journey_id UUID NOT NULL REFERENCES safety_journeys(id) ON DELETE CASCADE,
  user_id    UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_ok      BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE sos_events (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  -- store as text to avoid PostGIS dependency; use lat/lng columns instead
  lat               NUMERIC(10,7),
  lng               NUMERIC(10,7),
  location_text     TEXT,
  contacts_notified JSONB DEFAULT '[]',
  status            TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created','sent','resolved')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE location_shares (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  share_token TEXT UNIQUE NOT NULL DEFAULT gen_random_uuid()::TEXT,
  contact_id  UUID REFERENCES emergency_contacts(id) ON DELETE CASCADE,
  expires_at  TIMESTAMPTZ NOT NULL,
  revoked_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_journeys_user   ON safety_journeys(user_id, started_at DESC);
CREATE INDEX idx_sos_user        ON sos_events(user_id, created_at DESC);
CREATE INDEX idx_location_token  ON location_shares(share_token);

-- RLS
ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_journeys    ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_checkins    ENABLE ROW LEVEL SECURITY;
ALTER TABLE sos_events         ENABLE ROW LEVEL SECURITY;
ALTER TABLE location_shares    ENABLE ROW LEVEL SECURITY;

CREATE POLICY "contacts_self"  ON emergency_contacts FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "journeys_self"  ON safety_journeys    FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "checkins_self"  ON safety_checkins    FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "sos_self"       ON sos_events         FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
CREATE POLICY "locshare_self"  ON location_shares    FOR ALL USING (user_id IN (SELECT id FROM profiles WHERE auth_id = auth.uid()));
