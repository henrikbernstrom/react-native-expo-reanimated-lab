# Lab 1 — Gesture-driven Volume Slider (TDD)

Build a simple vertical volume slider controlled by a pan gesture. Implement the minimum to satisfy the colocated tests. Keep your changes inside `src/components/VolumeSlider.tsx` unless otherwise noted.

## What you will build

- A 200px-tall track with a visible draggable thumb.
- Vertical drag moves the thumb; movement is clamped to 0..200 px.
- Position is stored in a Reanimated shared value and drives an animated style.

## Acceptance criteria (from tests)

Tests live in `src/components/VolumeSlider.test.tsx`. They assert that:

- The component renders a child with `testID="volume-slider-thumb"` when provided via props.
- `useSharedValue` is used to track position.
- `clampToRange(-100, 0, 200) === 0`, `clampToRange(50, 0, 200) === 50`, `clampToRange(250, 0, 200) === 200`.
- `computePositionFromGesture(...)` returns a value clamped within `[0, 200]` and clamps extremes.

## Files to edit

- `src/components/VolumeSlider.tsx` (implementation)

## Props you can use

- `min?: number` (default 0)
- `max?: number` (default 200)
- `testID?: string` (set on the outer container)
- `thumbTestID?: string` (set on the thumb element)
- `trackTestID?: string` (set on the track element if you render one)

## Step-by-step tasks

1. Render structure with testIDs

- Render a container `View` and pass `props.testID` to it.
- Inside, render a thumb `View` and set `props.thumbTestID` so the test can find it.

2. State with Reanimated

- Create a shared value for Y position:

```ts
const min = _props.min ?? 0;
const max = _props.max ?? 200;
const y = useSharedValue(0);
```

3. Implement utilities

- Clamp helper:

```ts
export function clampToRange(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
```

- Compute position from gesture translation (simple, then clamp):

```ts
export function computePositionFromGesture(translationY: number, min: number, max: number): number {
  return clampToRange(translationY, min, max);
}
```

4. Gesture handling (RNGH v2)

- Create a vertical `PanGesture` and update `y.value` on `onUpdate`:

```ts
const gesture = Gesture.Pan().onUpdate((e) => {
  // In a worklet; keep math inline or ensure helpers are worklet-safe
  const next = Math.min(max, Math.max(min, e.translationY));
  y.value = next;
});
```

- Wrap your UI in `<GestureDetector gesture={gesture}>...</GestureDetector>`.

5. Animated styles for the thumb

- Translate the thumb by `y.value`:

```ts
const thumbStyle = useAnimatedStyle(() => ({
  transform: [{ translateY: y.value }],
}));
```

- Apply `thumbStyle` to the thumb element.

6. Basic visuals (keep it minimal)

- Make the track ~200 px tall and narrow so the clamping range matches visuals:

```ts
const styles = StyleSheet.create({
  track: { height: 200, width: 40, backgroundColor: '#333', borderRadius: 8, overflow: 'hidden' },
  thumb: {
    position: 'absolute',
    top: 0,
    left: 4,
    right: 4,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#09f',
  },
});
```

- Position the thumb from the top (translateY increases downward).

## Hints and gotchas

- Reanimated worklets: code in `onUpdate` runs on the UI thread. Prefer inline `Math.min/Math.max` there.
- Defaults: use `min=0`, `max=200` if props are not provided.
- Test IDs: if the test passes `thumbTestID="volume-slider-thumb"`, ensure the thumb uses that prop.
- Keep it simple: you don’t need easing, springs, or complex gestures for Lab 1.

## Run and verify

- Run the tests until green:

```sh
bun run test
```

- Optionally run the app to see your slider:

```sh
bun run dev
```

## Definition of done

- All tests in `src/components/VolumeSlider.test.tsx` pass.
- The slider renders with a visible thumb and responds to vertical drag within 0..200 px.
