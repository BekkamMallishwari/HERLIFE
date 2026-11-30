<div align="center">

# 🌸 HERLIFE
### *Everything that matters to her, in one little space.*

[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20Postgres-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-FF6F91?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

<br />

**HERLIFE** is a premium, mobile-first women's wellness, reproductive health, personal safety, and everyday companion Progressive Web App (PWA). Designed with Liquid & Frosted Glassmorphism, cute micro-interactions inspired by Duolingo-style character-driven engagement, and an original 3D peony-crown companion mascot named **Luna**.

</div>

---

## 🌟 Table of Contents
- [✨ Core Vision & Pillars](#-core-vision--pillars)
- [🎨 Visual Identity & Color System](#-visual-identity--color-system)
- [🧚 Meet Luna — Mascot System](#-meet-luna--mascot-system)
- [📱 Feature Modules](#-feature-modules)
  - [1. Period & Menstrual Health Tracker](#1-period--menstrual-health-tracker)
  - [2. Personal Safety Companion & SOS](#2-personal-safety-companion--sos)
  - [3. Wellness & Emotional Journal](#3-wellness--emotional-journal)
  - [4. Notes & Personal Organizer](#4-notes--personal-organizer)
  - [5. Notifications Center](#5-notifications-center)
  - [6. Pregnancy, Postpartum & Menopause Hub](#6-pregnancy-postpartum--menopause-hub)
- [🏗️ Complete Product Architecture](#️-complete-product-architecture)
- [🗄️ Database Architecture & RLS](#️-database-architecture--rls)
- [🚀 Quick Start & Installation](#-quick-start--installation)
- [🔐 Privacy, Safety & Medical Disclaimer](#-privacy-safety--medical-disclaimer)

---

## ✨ Core Vision & Pillars

HERLIFE is built around the reality that women shouldn't need six disconnected apps for their cycle, mood, personal thoughts, emergency safety, and life stages.

1. **Intelligent & Supportive**: Differentiates actual historical logs from calculated statistical estimates.
2. **Safety-Conscious**: Unmistakable emergency protocols with zero deceptive "fake safety score" or "guaranteed background tracking" claims.
3. **Private & Non-Judgemental**: Zero advertising trackers. Sensitive reproductive and location records are guarded by strict Row Level Security (RLS).
4. **Offline First with PWA**: Local IndexedDB caching powered by Dexie for guest mode and full offline continuity.

---

## 🎨 Visual Identity & Color System

HERLIFE rejects generic corporate healthcare dashboards in favor of a soothing **Liquid Glass** and **Frosted Glassmorphism** language with multilayered gradients and depth.

### 🌸 Primary Peony Palette
| Token | Hex | Role |
|---|---|---|
| `Dark Peony` | `#4A0818` | Primary Typography, High Contrast |
| `Deep Rose` | `#780830` | Primary Buttons, Active States |
| `Peony Red` | `#B01050` | Primary Gradient Anchor |
| `Vivid Peony`| `#D84080` | Accent Highlights, Badges |
| `Hot Pink` | `#F070A8` | Micro-interactions, Sparkles |
| `Pale Pink` | `#F8A8CC` | Translucent Borders, Glass Outlines |
| `Petal Blush` | `#FCD4E6` | Secondary Surfaces, Chips |
| `Petal White` | `#FFF0F6` | Default Canvas Background |

### 🍷 Wine-to-Blush & Safety Accents
- **Deep Wine (`#4B0F1E`) & Deepest Wine (`#2C0415`)**: Dark wine theme & depth surfaces.
- **Emergency Red (`#CC0000`)**: Accessible emergency styling for life-critical SOS triggers.

### 🪟 Frosted Glass UI Components
- `GlassCard`: Layered 20px blur card with subtle translucent borders.
- `GlassButton`: Tactile spring-animated rounded-pill buttons.
- `GlassInput`: Frosted input fields with focus glow.
- `GlassBottomSheet`: Mobile-first swipeable drawer.
- `LiquidProgress`: Shimmering gradient progress bar.

---

## 🧚 Meet Luna — Mascot System

**Luna** is HERLIFE’s original companion mascot. A soft, round, peony-pink floating spirit featuring a radiant peony-petal crown and expressive eyes. 

- **Interactive States**:
  - `idle`: Gentle levitation floating loop.
  - `wave`: Friendly greeting upon opening the app.
  - `bounce` & `celebrate`: Congratulatory bursts with particle sparkles when completing logs.
  - `think`: Thoughtful head-tilt during loading states.
  - `encourage` & `calm`: Supportive, soothing presence in health guidance sheets.

---

## 📱 Feature Modules

### 1. Period & Menstrual Health Tracker
- **Cycle Overview**: Real-time cycle day, phase identification (*Menstruation, Follicular, Ovulation, Luteal*), and days until estimated next period.
- **Visual Calendar**: Color-coded discrimination between actual logged period days, dashed statistical predictions, and estimated fertile windows.
- **Daily Logging**: Flow intensity (*Spotting, Light, Medium, Heavy*), 0–10 pain slider with medical advisory warnings, multi-symptom picker, energy levels, and notes.
- **Evidence-Based Guides**: Early/late bleeding guidelines and mild-to-severe pain management information with medical literature citations.

### 2. Personal Safety Companion & SOS
- **SOS Emergency Protocol**: Prominent emergency trigger with pre-filled, editable messages, one-tap handoff to WhatsApp, SMS, and direct cellular emergency calling.
- **Safety Journey**: Route destination input, custom journey timers, and periodic interval check-in prompts.
- **Emergency Contacts**: Trusted circle management with primary contact designation.
- **Honest Telemetry**: Explicit disclaimers highlighting mobile browser background execution limits; no fabricated safety ratings.

### 3. Wellness & Emotional Journal
- **Daily Mood Check-in**: 5-point emotional scale (*Great, Good, Okay, Low, Rough*) with energy, stress, and sleep sliders.
- **Weekly Insight Chart**: Bar visualization of the past 7 days' emotional trends.
- **Self-Care Checklist**: One-tap self-care routines (*Walking, Meditating, Reading, Music, Baths, etc.*).
- **Private Journal**: Free-writing canvas with daily gratitude prompts.

### 4. Notes & Personal Organizer
- **Card-Based Interface**: Pastel sticky cards with pin-to-top, search, and category filtering (*Personal, Health, Work, College, Shopping, Ideas, Travel*).
- **Checklist Mode**: Interactive strike-through checklist items for shopping lists and packing plans.

### 5. Notifications Center
- Categorized in-app notification inbox (*Period, Wellness, Safety, Notes*).
- Timed reminder scheduling with quiet hours support (10 PM – 8 AM).
- Privacy-first preview suppression for lock-screen reproductive alerts.

### 6. Pregnancy, Postpartum & Menopause Hub
- Dedicated lifecycle tracking dashboards with developmental milestones, postpartum recovery metrics, and menopause symptom severity logs.

---

## 🏗️ Complete Product Architecture

```
herlife/
├── public/                     # Icons, web manifest & favicon
├── src/
│   ├── app/                    # Root App, Providers & Router configuration
│   ├── assets/                 # Mascot Luna SVG & illustrations
│   ├── components/
│   │   ├── glass/              # Reusable Glassmorphism UI primitives
│   │   ├── mascot/             # Luna animated mascot component
│   │   ├── navigation/         # Header, bottom navigation & sidebar
│   │   └── ui/                 # Loading screens & feedback states
│   ├── features/
│   │   ├── authentication/     # Supabase Google OAuth & Guest mode
│   │   ├── onboarding/         # 3-step personalized setup flow
│   │   ├── dashboard/          # Modular dynamic home dashboard
│   │   ├── period-tracking/    # Calendar, cycle calculations & logging
│   │   ├── wellness/           # Mood tracker & gratitude journal
│   │   ├── notes/              # Notes organizer & checklist workspace
│   │   ├── safety/             # SOS modal, journey tracker & contacts
│   │   ├── profile/            # User preferences, themes & data controls
│   │   └── notifications/      # Notification center
│   ├── hooks/                  # Media query, offline detection & motion hooks
│   ├── lib/calculations/       # Pure cycle prediction & date algorithms
│   ├── services/               # Supabase client, IndexedDB & Map stubs
│   ├── styles/                 # Tailwind custom tokens & glass utilities
│   └── types/                  # Strict TypeScript domain interfaces
└── supabase/
    └── migrations/             # 5 production PostgreSQL SQL schemas with RLS
```

---

## 🗄️ Database Architecture & RLS

The database is built on PostgreSQL via Supabase with **Row Level Security (RLS)** active on every single table:

- `001_core.sql`: `profiles`, `user_modules`, `user_settings`, `user_consents`, `push_subscriptions`
- `002_period.sql`: `menstrual_cycles`, `period_logs`, `cycle_predictions`
- `003_pregnancy.sql`: `pregnancy_profiles`, `pregnancy_logs`, `appointments`, `postpartum_profiles`, `postpartum_logs`, `menopause_profiles`, `menopause_logs`
- `004_safety.sql`: `emergency_contacts`, `safety_journeys`, `safety_checkins`, `sos_events`, `location_shares`
- `005_wellness_notes_notifications.sql`: `mood_logs`, `wellness_journals`, `note_categories`, `notes`, `note_reminders`, `notifications`, `notification_schedules`

---

## 🚀 Quick Start & Installation

### Prerequisites
- Node.js 18+
- npm 9+

### 1. Clone & Enter the Directory
```bash
git clone https://github.com/TanushreeHarika/HERLIFE.git
cd HERLIFE/herlife
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the example environment template:
```bash
cp .env.example .env
```
Populate with your keys:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GOOGLE_MAPS_KEY=your-maps-api-key
VITE_VAPID_PUBLIC_KEY=your-vapid-public-key
```

### 4. Run Development Server
```bash
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### 5. Production Build & PWA Preview
```bash
npm run build
npm run preview
```

---

## 🔐 Privacy, Safety & Medical Disclaimer

- **Informational Companion Only**: HERLIFE is designed for personal organization and tracking. It is **not** a certified medical diagnostic tool or method of contraception. Always seek the advice of a qualified healthcare provider for any medical conditions.
- **Emergency Limitations**: Web-based SOS and journey features are dependent on network connectivity, device OS permissions, and user action. In an immediate life-threatening emergency, always contact local emergency services directly (*112 / 999 / 911*).
- **Data Protection**: Reproductive health and location telemetry are never sold, rented, or utilized for commercial ad profiling.

---

<div align="center">
  <sub>Crafted with care for every stage of her life. 🌸</sub>
</div>
