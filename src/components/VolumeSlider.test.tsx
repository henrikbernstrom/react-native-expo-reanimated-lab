import { render } from '@testing-library/react-native';
import React from 'react';
import * as Reanimated from 'react-native-reanimated';

import VolumeSlider, { clampToRange, computePositionFromGesture } from './VolumeSlider';

/**
 * Lab 1: Volume Slider (TDD contract)
 * - Vertical drag controls position
 * - Movement is clamped to 0..200 px
 * - A useSharedValue is used to track slider position
 */

describe('Lab 1 - VolumeSlider (colocated test)', () => {
  it('renders a visible thumb element inside the slider', () => {
    const { getByTestId } = render(
      <VolumeSlider testID="volume-slider" thumbTestID="volume-slider-thumb" />,
    );
    // Expect the thumb to exist; this will fail until the implementation renders a thumb with the given testID
    expect(getByTestId('volume-slider-thumb')).toBeTruthy();
  });

  it('uses useSharedValue to track position', () => {
    const spy = jest.spyOn(Reanimated, 'useSharedValue');
    render(<VolumeSlider testID="volume-slider" />);
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });

  it('clamps movement to 0..200 px', () => {
    expect(clampToRange(-100, 0, 200)).toBe(0);
    expect(clampToRange(50, 0, 200)).toBe(50);
    expect(clampToRange(250, 0, 200)).toBe(200);
  });

  it('computes position from gesture and clamps to bounds', () => {
    expect(computePositionFromGesture(0, 0, 200)).toBeGreaterThanOrEqual(0);
    expect(computePositionFromGesture(500, 0, 200)).toBe(200);
    expect(computePositionFromGesture(-500, 0, 200)).toBe(0);
  });
});
