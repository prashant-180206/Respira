# Respira — Mobile Application UI Implementation Plan

**Project:** Respira  
**Product:** Bilateral Nasal Pressure-Based Physiological Monitoring Application  
**Client:** Bhide Foundation  
**Document:** UI/UX and Frontend Implementation Specification  
**Implementation Phase:** Phase 1 — Complete UI Development  
**Status:** Ready for implementation

---

# 1. Project Overview

Respira is a mobile physiological health-monitoring application designed to transform raw bilateral nasal pressure sensor readings into meaningful, understandable health information.

The application is built around an existing sensor that independently measures pressure changes in the left and right nostrils.

The long-term product will provide:

- Real-time bilateral nasal breathing monitoring.
- Respiratory pattern analysis.
- Sleep-related breathing analysis.
- Heart rate variability (HRV) monitoring through compatible external devices.
- Metabolic health tracking using laboratory results.
- Historical health records and reports.
- Visualisation of physiological trends over time.

The application should feel like a premium, modern health-monitoring platform rather than a generic fitness tracker.

## 1.1 Current Development Objective

The immediate objective is to complete the entire mobile application's frontend UI before beginning hardware, backend or external-device integrations.

**The first milestone must deliver a fully navigable and visually complete application using realistic mock data.**

The application must be demonstrable without:

- A physical nasal sensor.
- Bluetooth integration.
- An ECG/PPG device.
- A pulse oximeter.
- A backend server.
- Cloud authentication.
- Real physiological analysis algorithms.

All screens, interactions, navigation flows, visualisations and application states should work using local mock data.

The architecture should make replacing mock data with actual integrations straightforward in subsequent development phases.

---

# 2. Product Identity and Design Direction

## 2.1 Application Name

Use **Respira** as the provisional application name.

Tagline:

**Understand Your Body. Beyond Breathing.**

The name and branding should be centralised in configuration files so that they can easily be changed later.

## 2.2 Visual Direction

Create a premium clinical-tech aesthetic.

The design should combine:

- The simplicity of Apple Health.
- The sophisticated health visualisations of Oura.
- The scientific presentation of medical monitoring software.
- The usability of modern mobile applications.

Avoid generic fitness-app aesthetics, excessive gradients, unnecessarily colourful cards and overly decorative illustrations.

The interface should feel professional enough for a research-oriented health-monitoring product while remaining approachable to ordinary users.

## 2.3 Colour System

Use a light theme as the primary design system.

| Token          | Colour  | Purpose                         |
| -------------- | ------- | ------------------------------- |
| Primary        | #16A6A0 | Primary actions and highlights  |
| Primary Dark   | #117E7A | Pressed states and emphasis     |
| Secondary      | #527CE8 | Secondary charts and indicators |
| Background     | #F7F9FC | Main application background     |
| Surface        | #FFFFFF | Cards and panels                |
| Text Primary   | #152238 | Main text                       |
| Text Secondary | #738096 | Supporting information          |
| Border         | #E8EDF3 | Card and input borders          |
| Success        | #269B70 | Positive status                 |
| Warning        | #D99A36 | Cautionary status               |
| Error          | #D65C63 | Errors and critical UI states   |

Use consistent semantic colour tokens rather than hardcoding colours throughout components.

### Chart colours

Maintain consistent colours throughout the application:

- Left nostril: Teal.
- Right nostril: Blue.
- Heart rate: Coral.
- HRV: Purple.
- Respiratory events: Amber.
- Metabolic indicators: Green.

Do not change the meaning of chart colours between screens.

## 2.4 Typography

Use Inter or Geist if available.

Typography hierarchy:

- Screen titles: 26–30px, semibold.
- Section headings: 18–20px, semibold.
- Card headings: 14–16px, medium.
- Main metric values: 28–36px.
- Body text: 14–16px.
- Secondary labels: 11–13px.

Use tabular numerals for measurements, durations and numerical statistics.

## 2.5 Component Styling

- Card radius: 16–22px.
- Buttons: 12–16px radius.
- Input fields: 12–14px radius.
- Use subtle borders and restrained shadows.
- Maintain consistent spacing based on a 4px grid.
- Use generous whitespace.
- Keep information density moderate.
- Use subtle transitions and animations.

Support responsive layouts and different Android screen sizes.

## 2.6 Dark Theme

The primary implementation should use the light theme.

However, structure the design tokens to support a future dark theme.

Live monitoring should eventually have an optional dark monitoring presentation suitable for nighttime use.

---

# 3. Application Navigation Architecture

Use a five-destination bottom navigation structure.

| Destination | Icon             | Purpose                                         |
| ----------- | ---------------- | ----------------------------------------------- |
| Home        | Layout Dashboard | Overall health overview                         |
| Monitor     | Activity         | Live sensor monitoring                          |
| Insights    | Chart / Activity | Respiratory, sleep, HRV and metabolic analytics |
| Reports     | File Text        | Historical sessions and reports                 |
| Profile     | User             | Personal details and settings                   |

Use a clean, floating or standard bottom navigation bar depending on the chosen UI framework.

The active destination should have a clear visual indicator.

## 3.1 Navigation Structure

```text
Respira
│
├── Onboarding
│   ├── Splash
│   ├── Welcome
│   ├── Introduction
│   ├── Profile Setup
│   ├── Health Disclaimer
│   ├── Device Introduction
│   └── Permissions
│
├── Authentication
│   ├── Login
│   ├── Register
│   └── Forgot Password
│
├── Main Application
│   │
│   ├── Home
│   │   └── Dashboard
│   │
│   ├── Monitor
│   │   ├── Device Connection
│   │   ├── Device Status
│   │   ├── Live Monitoring
│   │   ├── Recording
│   │   └── Session Complete
│   │
│   ├── Insights
│   │   ├── Respiratory
│   │   ├── Sleep
│   │   ├── HRV
│   │   └── Metabolic Health
│   │
│   ├── Reports
│   │   ├── Session History
│   │   ├── Session Details
│   │   ├── Daily Reports
│   │   ├── Weekly Reports
│   │   ├── Monthly Reports
│   │   └── PDF Preview
│   │
│   └── Profile
│       ├── Personal Information
│       ├── Connected Devices
│       ├── Notifications
│       ├── Preferences
│       ├── Privacy
│       └── About
│
└── Shared Components
    ├── Dialogs
    ├── Bottom Sheets
    ├── Empty States
    ├── Loading States
    └── Error States
```

---

# 4. Screen Implementation Requirements

## 4.1 Splash Screen

Create a minimal branded splash screen.

Requirements:

- Respira logo.
- Application name.
- Short tagline.
- Subtle logo animation.
- Smooth transition into onboarding or the main application.

Avoid lengthy splash animations.

## 4.2 Onboarding

Create an onboarding experience that introduces the product without overwhelming users.

Required screens:

1. Welcome to Respira.
2. Understand your breathing.
3. Explore sleep and respiratory insights.
4. Track additional physiological indicators.
5. Set up personal information.
6. Health monitoring disclaimer.
7. Introduction to the bilateral nasal sensor.
8. Setup completion.

Use minimal illustrations, clean typography and simple explanations.

Users must be able to skip optional onboarding steps.

Do not require physical sensor connectivity to complete onboarding.

## 4.3 Home Dashboard

This is the application's primary screen and should receive the most design attention.

The dashboard should provide an overview of the user's latest available information.

### Header

- Greeting based on time of day.
- User name.
- Profile avatar.
- Notification icon.
- Current date.

### Sensor Connection Card

Display:

- Sensor connection state.
- Device name when available.
- Battery information if available in mock data.
- Last synchronisation.
- Connect or reconnect action.

Provide distinct connected and disconnected states.

### Respiratory Overview

Display:

- Average breathing rate.
- Breathing regularity.
- Left/right nostril distribution.
- Latest respiratory session.
- Link to detailed respiratory analytics.

### Sleep Overview

Display:

- Last overnight recording duration.
- Number of possible airflow reduction events.
- Recording quality.
- Brief overnight summary.
- Link to sleep details.

### HRV Overview

Display:

- RMSSD.
- SDNN when available.
- Mean heart rate.
- Historical trend.
- External device connection status.

### Metabolic Overview

Display:

- Latest fasting glucose.
- Latest fasting insulin.
- HOMA-IR.
- HbA1c when available.
- Date of latest laboratory results.

### Additional Dashboard Sections

- Weekly respiratory trends.
- Recent recording sessions.
- Important observations.
- Recent reports.
- Quick access to live monitoring.

Use cards with consistent hierarchy.

Avoid displaying every available metric at the same visual importance.

---

# 5. Live Sensor Monitoring

This is the most distinctive module of the application.

It must be designed as a dedicated monitoring experience.

## 5.1 Device Connection Screen

Display:

- Sensor illustration.
- Connection status.
- Device discovery placeholder.
- Connect button.
- Connection instructions.
- Troubleshooting information.

For the current milestone, implement a simulated device connection.

Allow the user to switch between mock states:

- Disconnected.
- Searching.
- Connecting.
- Connected.
- Connection lost.

Do not implement actual Bluetooth functionality.

## 5.2 Live Monitoring Screen

The main screen must display two independent signal channels.

### Left Nostril Channel

- Teal waveform.
- Left nostril label.
- Signal status.
- Current signal value.

### Right Nostril Channel

- Blue waveform.
- Right nostril label.
- Signal status.
- Current signal value.

### Main Monitoring Area

Include:

- Two independent waveform visualisations.
- Optional combined breathing visualisation.
- Breathing rate.
- Recording duration.
- Inhalation and exhalation indicators.
- Signal quality.
- Sensor connection status.

Waveforms should be visually distinct.

Use a smooth scrolling chart with realistic-looking sample data.

The waveform should animate continuously during simulated recording.

Do not simply animate a decorative sine wave while displaying unrelated metrics. Keep the mock signal and displayed metrics internally consistent enough for demonstration.

### Recording Controls

Implement:

- Start recording.
- Pause recording.
- Resume recording.
- Stop recording.

Display an elapsed recording timer.

Show a confirmation dialog before stopping a recording.

### Monitoring States

Implement:

1. Not connected.
2. Connected but idle.
3. Recording.
4. Paused.
5. Poor signal.
6. Reconnecting.
7. Recording completed.

## 5.3 Session Completion Screen

After stopping a simulated recording, show:

- Session duration.
- Average breathing rate.
- Left/right signal distribution.
- Signal quality.
- Recording timestamp.
- Save session action.
- View session details action.

All values must be marked as illustrative mock data.

---

# 6. Respiratory Analysis Module

Create a dedicated respiratory analytics section.

The module should make bilateral breathing information understandable.

## 6.1 Respiratory Overview

Display:

- Average breathing rate.
- Breathing regularity.
- Average inhalation duration.
- Average exhalation duration.
- Left/right nostril distribution.
- Latest session information.

## 6.2 Breathing Rate Analysis

Include:

- Daily breathing-rate chart.
- Weekly comparison.
- Monthly trend.
- Average and minimum/maximum values where supported by mock data.
- Historical session comparison.

Provide time-range selectors:

- Day.
- Week.
- Month.

## 6.3 Inhalation and Exhalation Analysis

Display:

- Average inhalation duration.
- Average exhalation duration.
- Inhalation/exhalation ratio.
- Historical comparison.
- Visual breathing-cycle representation.

## 6.4 Breathing Regularity

Display:

- Regularity percentage.
- Irregular breathing periods.
- Session-level comparisons.
- Historical regularity chart.

Avoid inventing clinical classifications or thresholds.

## 6.5 Bilateral Nasal Comparison

This screen is particularly important.

Display:

- Left nostril signal.
- Right nostril signal.
- Relative distribution.
- Comparative waveform.
- Historical left/right balance.

Use consistent colours.

Do not present relative signal percentages as calibrated airflow volume.

## 6.6 Nasal Cycle Visualisation

Create a visual representation of changes in relative left/right nasal signal dominance over time.

Use:

- Timeline.
- Two-channel comparison.
- Visual transition indicators.
- Historical session comparison.

This feature should communicate the natural shift in nasal breathing dominance.

## 6.7 Possible Airflow Reduction Indicators

Display:

- Number of flagged events.
- Event duration.
- Event timeline.
- Signal quality around the event.
- Historical event frequency.

Always label these as possible airflow reduction events.

Do not present them as confirmed sleep apnea events or diagnoses.

---

# 7. Sleep Analysis Module

Create a dedicated overnight breathing analysis experience.

## 7.1 Sleep Overview

Display:

- Last overnight recording.
- Total valid recording time.
- Average breathing rate.
- Breathing regularity.
- Possible airflow reduction events.
- Recording quality.

Do not claim to measure actual sleep duration unless an appropriate sleep measurement source exists.

## 7.2 Overnight Timeline

Create an interactive timeline representing the overnight recording.

Display:

- Recording start and end.
- Signal availability.
- Periods of breathing irregularity.
- Possible airflow reduction events.
- Signal-quality changes.

Allow users to select an event to inspect its details.

## 7.3 Overnight Recording Details

Include:

- Left/right breathing waveforms.
- Event markers.
- Recording quality.
- Session summary.
- Relevant observations.

## 7.4 Night-to-Night Comparison

Display comparisons across multiple recordings.

Possible metrics:

- Recording duration.
- Average breathing rate.
- Regularity.
- Possible airflow reduction event count.
- Signal quality.

## 7.5 Sleep History

Create a historical list of overnight recordings.

Each entry should include:

- Date.
- Recording duration.
- Summary metrics.
- Event count.
- Recording quality.

Important: The nasal sensor alone cannot reliably determine REM, deep or light sleep stages.

Do not implement or display sleep-stage classifications.

---

# 8. HRV and Recovery Module

HRV requires compatible ECG/PPG heartbeat data.

The UI should support the module while clearly showing when an external cardiac device is unavailable.

## 8.1 HRV Overview

Display:

- RMSSD.
- SDNN.
- Mean heart rate.
- Latest measurement.
- Historical HRV trends.

## 8.2 HRV Trends

Implement:

- Daily trends.
- Weekly trends.
- Monthly trends.
- Historical comparisons.

## 8.3 Breathing and HRV Comparison

Provide a combined chart showing respiratory information alongside HRV information when compatible data is available.

Use separate visual channels and clear legends.

## 8.4 Device Availability

When no cardiac device is connected:

- Show an explanatory empty state.
- Explain why external heartbeat data is required.
- Provide a simulated connect-device interaction.
- Do not generate actual HRV results from nasal pressure data.

## 8.5 Relaxation Insights

Create a separate section for breathing-based relaxation indicators.

Clearly distinguish these estimates from actual HRV measurements.

---

# 9. Metabolic Health Module

This module stores laboratory-derived metabolic information.

## 9.1 Metabolic Overview

Display:

- Fasting glucose.
- Fasting insulin.
- HOMA-IR.
- HbA1c.
- Historical values.

## 9.2 Add Laboratory Results

Create a form for entering:

- Fasting glucose.
- Glucose unit.
- Fasting insulin.
- Insulin unit.
- HbA1c when available.
- Test date.
- Optional notes.

Validate inputs.

Provide support for appropriate unit conversions where required.

## 9.3 HOMA-IR Calculation

Implement a frontend calculation using the supported formula:

For glucose in mg/dL:

HOMA-IR = (Fasting glucose × Fasting insulin) / 405

For glucose in mmol/L:

HOMA-IR = (Fasting glucose × Fasting insulin) / 22.5

Display the calculation result and the source laboratory values.

Do not use fabricated laboratory measurements as real patient information.

## 9.4 Historical Records

Display:

- Laboratory history.
- Glucose trends.
- Insulin trends.
- HOMA-IR trends.
- HbA1c trends.

All laboratory results must have a recorded date.

Clearly distinguish measured laboratory values from calculated values.

---

# 10. Reports and History

Create a centralised reporting section.

## 10.1 Session History

Display all previous mock recording sessions.

Each session card should contain:

- Date.
- Start time.
- Duration.
- Session type.
- Signal quality.
- Main summary.

Support filtering by date and session category.

## 10.2 Individual Session Details

Display:

- Session overview.
- Bilateral waveform visualisation.
- Breathing statistics.
- Signal-quality information.
- Possible airflow reduction events.
- Session notes.

## 10.3 Daily Reports

Include:

- Daily respiratory summary.
- Latest available sleep information.
- HRV summary when available.
- Metabolic information when available.
- Important observations.

## 10.4 Weekly and Monthly Reports

Include:

- Respiratory trends.
- Sleep-related breathing comparisons.
- HRV trends.
- Laboratory trends where applicable.
- Historical comparisons.

## 10.5 PDF Report Preview

Create a professional report-preview interface.

The report design should include:

- Respira branding.
- User information.
- Reporting period.
- Summary metrics.
- Relevant charts.
- Session information.
- Data-source labels.
- Appropriate disclaimers.

For this UI milestone, PDF generation can use local mock data.

---

# 11. Profile and Settings

Implement the following screens.

## 11.1 Personal Information

- Name.
- Date of birth.
- Gender, if collected.
- Basic profile details.

Only collect information necessary for the product.

## 11.2 Connected Devices

Display:

- Nasal sensor.
- ECG/PPG device.
- Pulse oximeter.
- Other supported devices.

For now, all device interactions should be simulated.

## 11.3 Notifications

Implement UI controls for:

- Recording reminders.
- Report availability.
- Device connection notifications.
- General application notifications.

## 11.4 Preferences

Include:

- Measurement units.
- Theme preference.
- Date format.
- Notification preferences.

## 11.5 Privacy

Include UI for:

- Personal data information.
- Health-data information.
- Exporting personal information.
- Data deletion request.
- Privacy policy.

Actual privacy and account-management integrations will be implemented later.

## 11.6 About

Display:

- Application name.
- Version.
- Product description.
- Bhide Foundation attribution where appropriate.
- Disclaimer.
- Support information placeholder.

---

# 12. Mock Data Strategy

Mock data is essential for this milestone.

All application screens should be populated with realistic and internally consistent sample data.

Create dedicated mock-data modules.

Suggested structure:

```text
src/
├── mocks/
│   ├── dashboard.ts
│   ├── devices.ts
│   ├── respiratory.ts
│   ├── sleep.ts
│   ├── hrv.ts
│   ├── metabolic.ts
│   ├── sessions.ts
│   └── reports.ts
```

## 12.1 Mock Data Requirements

Include:

- Multiple respiratory sessions.
- Left and right waveform samples.
- Daily breathing-rate measurements.
- Overnight recordings.
- Possible airflow reduction events.
- HRV measurements.
- Laboratory results.
- Historical trends.
- Different device states.

Use consistent timestamps and values across modules.

All mock values must be clearly identifiable as demonstration data.

## 12.2 Data Architecture

Components should not contain large hardcoded datasets.

Use typed data objects and dedicated mock repositories.

Prepare service interfaces for future integration.

For example:

```ts
interface RespiratoryDataService {
  getSessions(): Promise<RespiratorySession[]>;

  getSession(id: string): Promise<RespiratorySession | null>;
}
```

The initial implementation should use a mock service.

Later, replace the mock implementation with real sensor and backend services without rewriting the UI components.

---

# 13. Shared Component Library

Create reusable components instead of implementing each screen independently.

## 13.1 Layout Components

- ScreenContainer.
- ScreenHeader.
- SectionHeader.
- ScrollableScreen.
- BottomNavigation.
- AppHeader.

## 13.2 Cards

- MetricCard.
- StatusCard.
- DeviceCard.
- SessionCard.
- InsightCard.
- ReportCard.
- ChartCard.

## 13.3 Chart Components

- RespiratoryWaveformChart.
- BilateralWaveformChart.
- BreathingRateChart.
- NostrilBalanceChart.
- HRVTrendChart.
- SleepTimelineChart.
- MetabolicTrendChart.

Charts should support:

- Responsive sizing.
- Consistent legends.
- Loading states.
- Empty states.
- Tooltips or selected-point details where appropriate.

Use a charting library suitable for React Native and avoid rendering chart data as static images.

## 13.4 Form Components

- TextInput.
- NumberInput.
- DateInput.
- SelectInput.
- Toggle.
- PrimaryButton.
- SecondaryButton.

## 13.5 Feedback Components

- EmptyState.
- LoadingState.
- ErrorState.
- ConnectionStatus.
- SignalQualityIndicator.
- ConfirmationDialog.
- BottomSheet.

---

# 14. Recommended Technical Architecture

Use the existing project stack if one has already been established. Otherwise, use:

- React Native.
- Expo.
- TypeScript.
- Expo Router.
- A reusable component system.
- React Native-compatible charting.
- Local mock data.
- A lightweight state-management solution.

Avoid introducing unnecessary dependencies.

Keep the architecture modular.

Suggested structure:

```text
Respira/
│
├── app/
│   ├── (onboarding)/
│   ├── (auth)/
│   └── (tabs)/
│
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── cards/
│   │   ├── charts/
│   │   ├── navigation/
│   │   └── feedback/
│   │
│   ├── features/
│   │   ├── dashboard/
│   │   ├── monitoring/
│   │   ├── respiratory/
│   │   ├── sleep/
│   │   ├── hrv/
│   │   ├── metabolic/
│   │   ├── reports/
│   │   └── profile/
│   │
│   ├── mocks/
│   ├── services/
│   ├── hooks/
│   ├── types/
│   ├── constants/
│   └── theme/
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
└── UI_IMPLEMENTATION_PLAN.md
```

---

# 15. Functional Requirements for the UI Milestone

The application must not be a collection of static mockup screens.

Implement real frontend interactions.

Required interactions:

1. Navigate between all primary destinations.
2. Open detailed analytics from dashboard cards.
3. Change chart date ranges.
4. Switch between different analytics categories.
5. Simulate device connection and disconnection.
6. Start, pause, resume and stop mock recording sessions.
7. Generate a session summary from simulated recordings.
8. View historical sessions.
9. Filter recording history.
10. Open individual session details.
11. Add laboratory results.
12. Calculate HOMA-IR from entered values.
13. View historical laboratory records.
14. Switch between available report types.
15. Preview report layouts.
16. Modify profile information using mock state.
17. Modify application preferences.
18. Display appropriate loading, error and empty states.

Persist appropriate demo preferences and mock entries locally if needed.

Do not create fake backend or Bluetooth integrations.

---

# 16. Scientific and Medical Presentation Rules

The application must communicate the limitations of its measurement sources.

These requirements are mandatory.

### Nasal Sensor

The nasal sensor measures separate left and right nostril pressure changes.

It can support visualisation and analysis of:

- Breathing patterns.
- Breathing rate.
- Inhalation and exhalation timing.
- Breathing regularity.
- Relative left/right signal distribution.
- Nasal cycle patterns.
- Possible airflow reductions.

Unless sensor calibration is established, do not present pressure readings as absolute airflow volume.

### Sleep

Do not claim that nasal pressure alone diagnoses sleep apnea.

Use the term:

**Possible airflow reduction events.**

Do not display clinical sleep stages based solely on nasal pressure.

### HRV

HRV requires heartbeat timing from compatible ECG/PPG measurements.

Do not calculate or fabricate HRV from nasal pressure data.

### Metabolic Health

HOMA-IR must come from fasting glucose and fasting insulin laboratory inputs.

Nasal pressure cannot detect insulin resistance.

### Relaxation Indicators

Breathing-based relaxation indicators must be labelled as estimates and kept separate from actual HRV measurements.

### Demo Data

Clearly label all illustrative metrics and charts as demonstration data.

Do not imply that mock measurements are real patient results.

---

# 17. Implementation Phases

Implement the UI in the following order.

## Phase 1 — Foundation

- Inspect the existing repository.
- Confirm the current React Native and Expo configuration.
- Establish the theme and design tokens.
- Create reusable UI components.
- Configure navigation.
- Create mock-data interfaces.

Deliverable: Working application shell and component foundation.

## Phase 2 — Main Application

- Splash screen.
- Onboarding.
- Authentication UI.
- Home dashboard.
- Bottom navigation.
- Profile and settings.

Deliverable: Fully navigable primary application.

## Phase 3 — Monitoring

- Device connection.
- Connection-state simulation.
- Live bilateral waveform charts.
- Recording controls.
- Session completion.

Deliverable: Demonstrable simulated sensor-monitoring experience.

## Phase 4 — Analytics

- Respiratory analysis.
- Sleep analysis.
- HRV.
- Metabolic health.

Deliverable: Complete health analytics experience with mock data.

## Phase 5 — Reports and Finalisation

- Session history.
- Session details.
- Daily, weekly and monthly reports.
- PDF preview.
- Empty and error states.
- Responsive testing.
- Visual consistency and interaction polish.

Deliverable: Complete frontend application ready for hardware and backend integration.

---

# 18. Acceptance Criteria

The first UI milestone is considered complete when:

- All planned primary screens are implemented.
- The application runs successfully on Android.
- Navigation works throughout the application.
- Every main module has meaningful mock data.
- Charts render correctly.
- Bilateral nasal monitoring has two distinct signal channels.
- Simulated recording controls work.
- Laboratory input forms work.
- HOMA-IR calculations work correctly.
- Report screens are navigable.
- Device availability states are implemented.
- Loading, error and empty states exist.
- No screen depends on a physical sensor or backend.
- Medical limitations are communicated correctly.
- The application maintains a consistent visual identity.
- The codebase is structured for future integrations.

---

# 19. Instructions for Agent

Before writing code:

1. Inspect the existing repository and identify the current framework, dependencies and conventions.
2. Do not overwrite an existing working project structure without understanding it.
3. Identify existing reusable components and dependencies.
4. Create a practical implementation plan based on the existing repository.
5. Begin with the design system, navigation and application shell.

During development:

- Implement complete screens rather than isolated visual snippets.
- Prioritise visual consistency and functional navigation.
- Use reusable components.
- Keep mock data separate from presentation components.
- Use TypeScript types for all important data structures.
- Avoid unnecessary dependencies.
- Do not implement actual sensor, Bluetooth, cloud or external-device integrations.
- Do not leave primary screens as placeholders.
- Do not use static screenshots as substitutes for interactive charts.
- Ensure all buttons and navigation elements perform meaningful actions.
- Use realistic but explicitly labelled mock data.

**Important:** Do not attempt to implement the entire application in one giant component. Build it incrementally, module by module, while maintaining a working application after each phase.

At the end of each phase:

1. Run the application.
2. Check for TypeScript errors.
3. Check navigation and interactions.
4. Verify that the screens render correctly.
5. Fix issues before moving to the next phase.

## Final Objective

Deliver a complete, premium-quality Respira mobile application frontend that demonstrates the entire intended product experience.

The application should be ready for presentation to the Bhide Foundation and structured so that actual nasal sensor connectivity, physiological analysis, external device integrations and backend services can be added in subsequent development phases without redesigning the frontend.

**Priority: Complete UI first. Integrations later.**
