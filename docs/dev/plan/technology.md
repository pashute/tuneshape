# Technology plan

This is the intended stack, not a list of dependencies already installed. Build
the first usable app for Metro web, keeping Android support in the architecture.
Add dependencies when their feature is implemented, use compatible versions
selected by Expo, and lock them in the package manager's lockfile.

## Runtime and development

- **Node.js LTS and npm:** development, scripts and dependency management.
- **Expo, React, React Native, React DOM, React Native Web and
  `@expo/metro-runtime`:** one TypeScript app, Metro web development now and
  Android builds later. Use `npx expo start --web`; verify Android compatibility
  as platform-specific functionality is added.
- **TypeScript:** shared, typed app and service code.
- **`react-native-svg`:** the clock, note, rhythm and tune shapes on web and
  Android. Adapt input and layout for keyboard, pointer and touch.
- **`expo-audio`:** basic sound playback behind a music audio interface. Check
  timing and browser/device support before relying on it for synchronized
  music; use a platform-specific engine if the interface needs one.
- **Web MIDI API:** browser MIDI through a web adapter, with permission and
  connection errors shown to the user. Android needs a separate native adapter;
  Web MIDI is not assumed to be available there.
- **`@react-native-async-storage/async-storage`:** non-sensitive preferences
  and local app state. Import/export `.tuno` files through platform adapters.
  **`yaml`** reads and writes the YAML song example and notation data; validate
  input with **`zod`**. Preserve the supplied source notation where timing or
  interpretation has not been specified.
- **Node.js, Express and the `openai` SDK:** a small server for AI chat and
  tool calls. The client calls the server; provider credentials remain on the
  server, not in web bundles, logs or chat. The server validates tool arguments
  with `zod`, enforces action permissions and confirms destructive actions.
  The application exposes a documented app-control interface rather than
  allowing the model to operate arbitrary code or UI selectors.
- **ESLint, TypeScript ESLint and Prettier:** consistent code and static
  checks. Use Expo's compatible lint configuration.

## Proposed source structure

Keep UI, responsive layout and music behavior separate within each component
or view. Share state and business logic rather than copying it into the views.
The exact files may grow as features are implemented.

```text
src/
  components/
    <component>/
      ui.tsx
      responsive.ts
      music.ts
  views/
    rhythm/
    notes/
    tune/
    tunotes/
    settings/
    chat/
  music/
    midi/                 # browser and future Android adapters
    tunotes/              # notation, song data, parsing and formatting
    playback/             # scheduling and audio interface
  app-control/            # typed tools, permissions and instructions for AI
  infrastructure/         # storage, platform and network adapters
server/
  chat/                   # provider integration and tool dispatch
testing/
  unit/
  e2e/
```

The actual folder structure will be created as the app is implemented; the
current HTML mockups remain independent design previews.

## Testing

- **Jest, `jest-expo` and `@types/jest`:** unit tests for functions and
  non-UI behavior, especially notation, timing, validation, MIDI adapters
  and app-control permissions. Add or revise tests after implementing the
  functions; isolate device and network dependencies.
- **Playwright and `@playwright/test`:** end-to-end checks against Metro web,
  exercising the real UI, navigation, responsive layout, settings and chat
  states. Use a test server or mocked service for deterministic AI responses.
  Check both desktop and mobile viewport sizes.
- Run type checking, lint, focused unit tests and affected end-to-end tests in
  CI. No UI component unit-test suite is planned.

## Future versions

- **MIDI to Tunotes and Tunotes to MIDI:** Add conversion in both directions.
- **Internationalization:** Translate the interface into additional
  languages, including Hebrew and Japanese, with bidirectional layout support
  for Hebrew.
- **Themes:** Add theme selection in version 1.1 using the free, MIT-licensed
  `@shopify/restyle` package. Add the dependency when the feature is
  implemented.

### Feature-test organization

This tree is a future plan only; do not create it until feature testing is
scheduled:

```text
testing/
  features/
    rhythm/
    notes/
    tune/
    tunotes/
    settings/
    chat/
    midi/
```
