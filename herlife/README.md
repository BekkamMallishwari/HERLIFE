# HERLIFE

> Everything that matters to her, in one little space.

A premium, mobile-first women's wellness, reproductive health, personal safety and everyday companion PWA.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy env template
cp .env.example .env
# Edit .env with your Supabase + Google Maps keys

# 3. Dev server
npm run dev

# 4. Build
npm run build

# 5. Preview built PWA
npm run preview
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | Yes | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key |
| `VITE_GOOGLE_MAPS_KEY` | Safety module | Domain-restricted Maps API key |
| `VITE_VAPID_PUBLIC_KEY` | Push notifications | VAPID public key |

---

## Supabase Setup

1. Create a new Supabase project.
2. Enable **Google OAuth** in Authentication → Providers.
3. Set your app's URL in Authentication → URL Configuration.
4. Run migrations **in order** from `supabase/migrations/`.
5. Deploy Edge Functions from `supabase/functions/`.

---

## Project Structure

```
src/
  app/           # Router + providers
  components/    # Shared glass UI, mascot, navigation
  features/      # Feature modules (auth, dashboard, period, notes, safety…)
  hooks/         # Shared hooks
  lib/           # Pure calculation utilities
  services/      # Supabase, Maps, storage
  styles/        # Global CSS + design tokens
  assets/        # Luna mascot SVG, illustrations
  types/         # TypeScript types
supabase/
  migrations/    # PostgreSQL schema (run in order)
  functions/     # Edge functions (notifications, SOS alert…)
```

---

## Modules

| Module | Status |
|---|---|
| Period Tracker | ✅ Phase 2 |
| Wellness & Mood | ✅ Phase 2 |
| Notes & Organizer | ✅ Phase 2 |
| Personal Safety + SOS | ✅ Phase 4 |
| Pregnancy | 🔧 Phase 3 |
| Postpartum | 🔧 Phase 3 |
| Menopause | 🔧 Phase 3 |
| Push Notifications | 🔧 Phase 5 |

---

## Privacy & Medical Disclaimer

HERLIFE is an informational and tracking companion. It is **not** a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for health concerns.

Emergency safety features (SOS) are supplementary tools — always call your local emergency services first.
