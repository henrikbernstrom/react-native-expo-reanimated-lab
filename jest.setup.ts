import '@testing-library/jest-native/extend-expect';

// Mock Reanimated per docs
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import mockRNReanimated from 'react-native-reanimated/mock';

jest.mock('react-native-reanimated', () => {
  // Reanimated mocking also needs the Babel plugin installed
  return mockRNReanimated;
});

// Silence the useNativeDriver warning in tests
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');

// Gesture handler mock
jest.mock('react-native-gesture-handler', () => {
  const RNGH = require('react-native-gesture-handler/jestSetup');
  return RNGH;
});
