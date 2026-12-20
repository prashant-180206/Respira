# Respira

**Understand Your Body. Beyond Breathing.**

Respira is a mobile app (Expo / React Native) that shows easy-to-understand breathing information from the **Respira nasal sensor**. The sensor measures breathing from the **left and right side of the nose** separately, and the app turns that into simple, readable insights.

> **UI milestone (demo):** This version uses realistic mock/demo data only. No real sensor/Bluetooth connection, no backend, and no medical diagnosis.

## What the app does (nasal sensor only)

- **Home** – simple overview of your latest breathing check, left/right nose balance, last night's sleep breathing, and recent checks.
- **Live** – a live breathing check screen showing left and right nose signals in real time (simulated), with start/pause/stop and a plain-language summary.
- **Insights**
  - **Breathing** – breaths per minute, breathing steadiness, breathing-in/out timing, and left/right nose balance.
  - **Sleep breathing** – how breathing looked during sleep and short breathing slowdowns that were noticed.
- **History** – past breathing checks and sleep recordings with easy details.
- **Contact** – contact details for **Bhide Foundation for Sleep and Healthcare consultation**.

## Easy-to-understand language

The app is designed for non-technical users. It avoids clinical jargon where possible and uses plain labels like:
- "Breaths per minute" (instead of raw rate metrics)
- "Breathing steadiness" (instead of regularity/variability jargon)
- "Left / right nose balance" (relative signal balance)
- "Breathing slowdowns noticed" (not a diagnosis)

**Important:** Respira shows breathing information from the nasal sensor. It does **not** provide a medical diagnosis. For medical advice, contact a healthcare professional.

## Tech stack

- **Expo** (~58) + **React Native** (0.88) + **TypeScript**
- **Expo Router** (file-based routing)
- **gluestack-ui v5** (component system, NativeWind v5 / Tailwind v4 CSS-first) + custom app components
- Mock/demo data services (ready to swap with real sensor/backend services later)

## Project structure

```text
respira/
├── src/
│   ├── app/                    # Expo Router screens
│   │   ├── _layout.tsx         # Root stack
│   │   ├── (tabs)/             # Bottom tabs: Home, Live, Insights, History, Contact
│   │   ├── insights/           # Breathing + Sleep breathing detail screens
│   │   └── reports/            # Check details
│   ├── components/
│   │   ├── ui/                 # gluestack-ui v5 components (copy-paste, managed by CLI)
│   │   ├── common/             # Reusable app UI (Screen, Card, Typography, Button, primitives)
│   │   ├── cards/              # Metric/session/observation cards
│   │   └── charts/             # Simple chart components (demo)
│   ├── mocks/                  # Realistic demo data (dashboard, sessions)
│   ├── types/                  # Shared TypeScript types
│   ├── constants/              # Theme tokens + branding (Respira name/tagline/colors)
│   └── hooks/                  # Theme hooks
├── assets/                     # Images/icons
├── plan/                       # Product prompt and project plan
└── package.json
```

## Getting started

### Prerequisites
- Node.js (LTS recommended)
- pnpm
- Expo tooling (`npx expo` / Expo Go or a dev build)

### Install & run

```bash
pnpm install
pnpm start
```

Then:
- `pnpm android` – run on Android
- `pnpm ios` – run on iOS (macOS)
- `pnpm web` – run on web

## gluestack-ui v5 (components)

This project uses **gluestack-ui v5** (copy-paste component model). Components live in `src/components/ui/` and are added via the gluestack CLI.

### Add / update gluestack components

```bash
# initialize (already configured for NativeWind v5)
pnpm dlx gluestack-ui@latest init --use-pnpm --nativewind-v5 --path src/components/ui

# add components
pnpm dlx gluestack-ui@latest add button
pnpm dlx gluestack-ui@latest add card
pnpm dlx gluestack-ui@latest add text
pnpm dlx gluestack-ui@latest add heading
pnpm dlx gluestack-ui@latest add box
pnpm dlx gluestack-ui@latest add hstack
pnpm dlx gluestack-ui@latest add vstack
pnpm dlx gluestack-ui@latest add badge
pnpm dlx gluestack-ui@latest add progress
pnpm dlx gluestack-ui@latest add divider
pnpm dlx gluestack-ui@latest add icon
pnpm dlx gluestack-ui@latest add pressable
```

> Note: gluestack-ui v5 uses Tailwind v4 (CSS-first). The CLI manages required config (e.g. `global.css`, `metro.config.js`, provider setup) for the selected styling engine.

## Branding & theme

- Brand/name/tagline and colors are centralized in `src/constants/theme.ts`.
- Primary direction: clean, clinical-tech, light theme with Respira teal (`#16A6A0`).
- Chart meaning is consistent (left = teal, right = blue).

## Mock data & future integration

- Screens read from typed mock modules in `src/mocks/` and types in `src/types/`.
- To connect real data later, replace mock data sources with sensor/backend services behind the same shapes (keep UI components unchanged).

## Contact

**Bhide Foundation for Sleep and Healthcare consultation**  
(See the in-app Contact tab for phone/email/website/address details.)

## Disclaimer

Respira is a breathing-information app for the nasal sensor. It is not a medical device diagnosis tool in this milestone and does not provide medical diagnosis. All displayed measurements in this build are demo data.
