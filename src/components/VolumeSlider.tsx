import React from 'react';
import { View } from 'react-native';

// Expected to clamp a value between min and max
export function clampToRange(value: number, min: number, max: number): number {
  // TODO: implement
  return value as number as any;
}

// Expected to compute new position from a pan translation
export function computePositionFromGesture(translationY: number, min: number, max: number): number {
  // TODO: implement
  return translationY as number as any;
}

export type VolumeSliderProps = {
  min?: number; // default 0
  max?: number; // default 200
  testID?: string;
  thumbTestID?: string;
  trackTestID?: string;
};

export default function VolumeSlider(_props: VolumeSliderProps) {
  // TODO: implement Reanimated PanGesture, useSharedValue, interpolate and clamping
  return <View testID={_props.testID} />;
}
