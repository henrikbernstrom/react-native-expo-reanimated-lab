# Tone Lab (React Native + Expo + Reanimated)

A hands-on series of four labs to build an interactive gesture-driven audio app using Test-Driven Development (TDD).

Tech stack: Expo (React Native), TypeScript, React Native Reanimated, React Native Gesture Handler, Jest, Bun.

## Objectives

- Practice TDD in a mobile UI context: write a failing test, implement the minimum to pass, refactor.
- Learn gesture handling and animations with RNGH + Reanimated.
- Connect UI gestures to sound synthesis/playback.
- Ship incrementally with quality gates (lint, format, tests via Husky).

## Prerequisites

- Node 18+ and Bun installed: https://bun.sh
- iOS: Xcode + Simulator. Android: Android Studio + Emulator.
- Git + GitHub (SSH recommended).

## Project Setup

```sh
bun install
bun run prepare   # sets up Husky git hooks
```

Run the app (dev):

```sh
bun run dev
```

Run tests:

```sh
bun run test
# or watch
bun run test:watch
```

## TDD Workflow (used across all labs)

1. Write or study the failing test(s) for the current lab.
2. Implement the minimum code to make tests pass.
3. Refactor for clarity and performance while keeping tests green.
4. Repeat. Commit frequently. Push only when tests are green (pre-push hook enforces this).

Tips:

- Keep implementation minimal; let tests drive structure and APIs.
- Add tests when you discover an edge case.
- Prefer small, composable functions and animated styles.

## Git Workflow

- Work on a dedicated branch per lab: `lab-1`, `lab-2`, `lab-3`, `lab-4`.
- Keep commits small; ensure tests pass locally before pushing.
- The repository enforces:
  - Pre-commit: Prettier via `lint-staged`.
  - Pre-push: Jest tests. Push is blocked if tests fail.

Commands you’ll use:

```sh
git checkout lab-1   # start Lab 1
# ... work, commit, test ...
git push -u origin lab-1
```

If you must bypass hooks (not recommended):

```sh
git push --no-verify origin <branch>
```

## Repository Structure

- `App.tsx` — entry point (you may wire components here during labs).
- `src/components/` — components under test (per-lab files live here).
- `jest.setup.ts` — Jest configuration for RN.
- `babel.config.js` — ensure `react-native-reanimated/plugin` is last.
- `.husky/` — Git hooks.

## Lab Overviews and Deliverables

Below is a suggested narrative. Your starter branch for each lab contains tests or guidance that define acceptance criteria.

### Lab 1 — Gesture-driven Volume Slider

Goal: Build a vertical slider controlled by a pan gesture with clamped movement and animated thumb.

You’ll:

- Render a track and a draggable thumb.
- Use Reanimated `useSharedValue` for position.
- Use RNGH v2 `PanGesture` to update the position.
- Clamp movement to a fixed range (e.g., 0..200 px).
- Expose testIDs to satisfy provided unit tests.

Deliverables:

- `src/components/VolumeSlider.tsx` implementation.
- All tests for Lab 1 passing locally (`bun run test`).

### Lab 2 — Map Gesture to Audio

Goal: Convert slider position into a normalized volume [0..1] and drive audio output.

You’ll:

- Derive volume from the slider position.
- Introduce audio playback/synthesis (e.g., Tone.js or Expo AV — as the lab materials dictate).
- Provide an `onChange(volume)` callback and verify behavior with tests/mocks.

Deliverables:

- Audio wiring that reacts to slider updates.
- Tests verifying volume mapping and side effects.

### Lab 3 — Animated Feedback and Constraints

Goal: Improve UX with smooth animations and accessibility-friendly feedback.

You’ll:

- Add visual affordances (press-in scaling, color changes).
- Ensure constraints (bounds, snapping, or easing) are respected.
- Refactor for readability; keep performance in mind (worklet-safe code).

Deliverables:

- Enhanced animations and styles with passing tests.

### Lab 4 — Composition and Polish

Goal: Compose multiple controls, finalize UX, and harden the system.

You’ll:

- Combine sliders/controls into a cohesive screen.
- Add integration tests for interactions between components.
- Handle edge cases and finalize documentation.

Deliverables:

- A small, polished interactive sound UI.
- Green test suite and clean CI-ready repository.

## How to Work Through the Labs (Start to Finish)

1. Fork, clone, install dependencies (`bun install`).
2. Check out the current lab branch (e.g., `lab-1`).
3. Read the tests in `src/components/` to understand acceptance criteria.
4. Start the TDD loop: make tests fail, implement minimally, make them pass, refactor.
5. Keep running `bun run test` and `bun run dev` for fast feedback.
6. Commit often. Push when tests are green.
7. When done with a lab then proceed to the next lab branch. Checkout/compare the provided solution.

## Quality Gates

- Linting/formatting: `bunx eslint` and Prettier run on staged JS/TS files.
- Testing: Jest must pass prior to pushing (via Husky pre-push).

## Troubleshooting

- Reanimated plugin order: ensure `react-native-reanimated/plugin` is the last plugin in `babel.config.js`.
- Jest/Reanimated issues: clear caches, ensure `jest-expo` preset is used.
- Metro issues: `bunx expo start -c`.
- Simulator/emulator networking: use Expo DevTools for device connection hints.

## License

MIT (or as specified by your organization).
