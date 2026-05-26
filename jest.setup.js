// Jest setup file for React Native Testing Library

// Mock react-native-worklets
jest.mock('react-native-worklets', () => ({
  useSharedValue: jest.fn(),
  useAnimatedStyle: jest.fn(),
  withTiming: jest.fn(),
  withSpring: jest.fn(),
}));

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const View = require('react-native').View;
  return {
    default: {
      call: jest.fn(),
      View: View,
    },
    View: View,
    useSharedValue: jest.fn(() => ({ value: 0 })),
    useAnimatedStyle: jest.fn(() => ({})),
    withTiming: jest.fn((value) => value),
    withSpring: jest.fn((value) => value),
    withRepeat: jest.fn((value) => value),
    withSequence: jest.fn((...values) => values[0]),
    withDelay: jest.fn((delay, value) => value),
    Easing: {
      linear: jest.fn(),
      ease: jest.fn(),
      quad: jest.fn(),
      cubic: jest.fn(),
      bezier: jest.fn((a, b, c, d) => jest.fn()),
      elastic: jest.fn((bounciness) => jest.fn()),
      in: jest.fn((easing) => jest.fn()),
      out: jest.fn((easing) => jest.fn()),
      inOut: jest.fn((easing) => jest.fn()),
    },
  };
});

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));
